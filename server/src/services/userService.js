const path = require('path');
const bcrypt = require('bcrypt');
const createHttpError = require('http-errors');

const { User, VerificationCode } = require('../db/models');
const mailService = require('./mailService');
const tokenService = require('./tokenService');
const UserDto = require('../dtos/userDto');
const { staticPath } = require('../config/staticConfig');
const deleteFile = require('../utils/deleteFile');

class UserService {
    constructor() {
        this.registrationCodes = new Map();
    }

    async sendRegistrationCode(email) {
        const candidate = await User.findOne({ where: { email } });

        if (candidate) {
            throw createHttpError(409, 'User with this email already exists!');
        }

        const radnomCode = String(Math.floor(100000 + Math.random() * 900000));
        const type = 'registration';
        const expiresAt = Date.now() + 10 * 60 * 1000;

        const { code } = await VerificationCode.create({ email, code: radnomCode, type, expiresAt });

        await mailService.sendCode(email, code);
        return { sent: true };
    }

    async registration(fullName, age, email, sex, password, image, code) {
        const candidate = await User.findOne({ where: { email } });

        if (candidate) {
            throw createHttpError(409, 'User with this email already exists!');
        }
        const pendingCode = await VerificationCode.findOne({ where: { email } });

        if (!pendingCode || pendingCode.expiresAt < Date.now()) {
            await VerificationCode.destroy({ where: { email } });
            throw createHttpError(400, 'Confirmation code has expired or was not sent!');
        }

        if (pendingCode.code !== String(code).trim()) {
            throw createHttpError(400, 'Invalid confirmation code!');
        }

        const hashPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            fullName,
            email,
            age,
            sex,
            password: hashPassword,
            role: 'user',
            image,
        });

        await VerificationCode.destroy({ where: { email } });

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

    async updateAuthorizedUser(id, filename, body, t) {
        const uploadedFilePath = filename ? path.resolve(staticPath, 'images', 'users', filename) : null;

        try {
            const foundUser = await User.findByPk(id, { transaction: t });

            if (!foundUser) {
                await t.rollback();
                if (uploadedFilePath) await deleteFile(uploadedFilePath);
                throw createHttpError(404, 'User not found!');
            }

            const oldImage = foundUser.image;
            const allowedFields = ['fullName', 'email', 'age', 'sex'];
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
                await t.rollback();
                if (uploadedFilePath) await deleteFile(uploadedFilePath);
                throw createHttpError(404, 'User not found!');
            }

            if (filename && oldImage && oldImage !== filename) {
                const oldImagePath = path.resolve(staticPath, 'images', 'users', oldImage);
                await deleteFile(oldImagePath);
            }

            return updatedUser;
        } catch (error) {
            if (!t.finished) await t.rollback();
            if (uploadedFilePath) await deleteFile(uploadedFilePath);
            throw error;
        }
    }
}

module.exports = new UserService();
