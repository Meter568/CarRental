const path = require('path');
const bcrypt = require('bcrypt');
const createHttpError = require('http-errors');

const { User, VerificationCode, sequelize } = require('../db/models');
const mailService = require('./mailService');
const tokenService = require('./tokenService');
const UserDto = require('../dtos/userDto');
const { staticPath } = require('../config/staticConfig');
const deleteFile = require('../utils/deleteFile');
const { VERIFICATION_CODE_TYPES, USER_ROLES } = require('../constants');

class UserService {
    async sendRegistrationCode(email) {
        const candidate = await User.findOne({ where: { email } });

        if (candidate) {
            throw createHttpError(409, 'User with this email already exists!');
        }

        const randomCode = String(Math.floor(100000 + Math.random() * 900000));
        const type = VERIFICATION_CODE_TYPES.REGISTRATION;
        const expiresAt = Date.now() + 10 * 60 * 1000;

        await VerificationCode.destroy({ where: { email, type } });
        const { code } = await VerificationCode.create({ email, code: randomCode, type, expiresAt });

        await mailService.sendCode(email, code);
    }

    async sendForgetPasswordCode(email) {
        const candidate = await User.findOne({ where: { email } });

        if (!candidate) {
            throw createHttpError(404, 'User not found');
        }

        const randomCode = String(Math.floor(100000 + Math.random() * 900000));
        const type = VERIFICATION_CODE_TYPES.PASSWORD_RESET;
        const expiresAt = Date.now() + 10 * 60 * 1000;

        await VerificationCode.destroy({ where: { email, type } });
        const { code } = await VerificationCode.create({ email, code: randomCode, type, expiresAt });

        await mailService.sendCodeForgetPassword(email, code);
    }

    async registration(fullName, age, email, phone, sex, password, image, code) {
        const codeType = VERIFICATION_CODE_TYPES.REGISTRATION;
        const userRole = USER_ROLES.USER;

        const candidate = await User.findOne({ where: { email } });

        if (candidate) {
            throw createHttpError(409, 'User with this email already exists!');
        }
        const pendingCode = await VerificationCode.findOne({ where: { email, type: codeType } });

        if (!pendingCode || pendingCode.expiresAt < Date.now()) {
            await VerificationCode.destroy({ where: { email, type: codeType } });
            throw createHttpError(400, 'Confirmation code has expired or was not sent!');
        }

        if (pendingCode.code !== String(code).trim()) {
            throw createHttpError(400, 'Invalid confirmation code!');
        }

        const hashPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            fullName,
            email,
            phone,
            age,
            sex,
            password: hashPassword,
            role: userRole,
            image,
        });

        await VerificationCode.destroy({ where: { email, type: codeType } });

        const userDto = new UserDto(user);
        const tokens = await tokenService.generateTokens({ ...userDto });

        await tokenService.saveToken(userDto.id, tokens.refreshToken);

        return { ...tokens };
    }

    async login(email, password) {
        const user = await User.findOne({ where: { email } });
        if (!user) {
            throw createHttpError(401, 'No user with this email was found!');
        }

        if (user.isBlocked) {
            throw createHttpError(403, 'This account has been blocked. Contact support for help restoring access.');
        }

        const isPassEquals = await bcrypt.compare(password, user.password);

        if (!isPassEquals) {
            throw createHttpError(401, 'Incorrect password!');
        }

        const userDto = new UserDto(user);
        const tokens = await tokenService.generateTokens({ ...userDto });

        await tokenService.saveToken(userDto.id, tokens.refreshToken);
        return { ...tokens };
    }

    async logout(refreshToken) {
        const token = await tokenService.removeToken(refreshToken);
        return token;
    }

    async refresh(refreshToken) {
        if (!refreshToken) {
            throw createHttpError(401, 'User is not authorized!');
        }
        const userData = tokenService.validateRefreshToken(refreshToken);
        const tokenFromDb = await tokenService.findToken(refreshToken);
        if (!userData || !tokenFromDb) {
            throw createHttpError(401, 'User is not authorized!');
        }

        const user = await User.findByPk(userData.id);
        const userDto = new UserDto(user);
        const tokens = await tokenService.generateTokens({ ...userDto });

        await tokenService.saveToken(userDto.id, tokens.refreshToken);

        return {
            ...tokens,
        };
    }

    async forgetPassword(email, code, password) {
        const t = await sequelize.transaction();
        const type = VERIFICATION_CODE_TYPES.PASSWORD_RESET;

        try {
            if (typeof code !== 'string' || !/^\d{6}$/.test(code)) {
                throw createHttpError(400, 'Enter a valid 6-digit reset code');
            }

            if (typeof password !== 'string' || password.length < 2) {
                throw createHttpError(400, 'Password must be at least 2 characters');
            }

            const candidate = await User.findOne({ where: { email }, transaction: t });

            if (!candidate) {
                throw createHttpError(404, 'User not found');
            }

            const pendingCode = await VerificationCode.findOne({
                where: { email, type },
                order: [['createdAt', 'DESC']],
                transaction: t,
            });

            if (!pendingCode || pendingCode.expiresAt < Date.now()) {
                await VerificationCode.destroy({
                    where: { email, type },
                    transaction: t,
                });
                throw createHttpError(400, 'The reset code has expired or was not sent');
            }

            if (pendingCode.code !== String(code).trim()) {
                throw createHttpError(400, 'Invalid password reset code');
            }

            const hashPassword = await bcrypt.hash(password, 10);

            const [count] = await User.update(
                { password: hashPassword },
                { where: { id: candidate.id }, transaction: t },
            );

            if (count === 0) {
                throw createHttpError(400, 'Password could not be reset');
            }

            await VerificationCode.destroy({ where: { email, type }, transaction: t });
            await tokenService.removeTokensByUserId(candidate.id, t);
            await t.commit();
        } catch (error) {
            if (!t.finished) await t.rollback();
            throw error;
        }
    }

    async updateAuthorizedUser(id, filename, body) {
        const t = await sequelize.transaction();
        const uploadedFilePath = filename ? path.resolve(staticPath, 'images', 'users', filename) : null;

        try {
            const foundUser = await User.findByPk(id, { transaction: t });

            if (!foundUser) {
                throw createHttpError(404, 'User not found!');
            }

            const oldImage = foundUser.image;
            const allowedFields = ['fullName', 'email', 'phone', 'age', 'sex'];
            const updates = Object.fromEntries(
                allowedFields.filter((field) => Object.hasOwn(body, field)).map((field) => [field, body[field]]),
            );

            if (filename) updates.image = filename;

            const [count, [updatedUser]] = await User.update(updates, {
                where: { id },
                returning: true,
                transaction: t,
            });

            if (count === 0 || !updatedUser) {
                throw createHttpError(404, 'User not found!');
            }

            if (filename && oldImage && oldImage !== filename) {
                const oldImagePath = path.resolve(staticPath, 'images', 'users', oldImage);
                await deleteFile(oldImagePath);
            }

            await t.commit();
            return updatedUser;
        } catch (error) {
            if (!t.finished) await t.rollback();
            if (uploadedFilePath) {
                try {
                    await deleteFile(uploadedFilePath);
                } catch (cleanupError) {
                    if (cleanupError.code !== 'ENOENT') {
                        console.error('Failed to delete uploaded user image:', cleanupError);
                    }
                }
            }
            throw error;
        }
    }
}

module.exports = new UserService();
