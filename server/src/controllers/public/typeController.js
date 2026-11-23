const { Type } = require('../../db/models');

class TypeController {
    async getTypes(req, res, next) {
        try {
            const types = await Type.findAll({
                raw: true,
                attributes: {
                    exclude: ['createdAt', 'updatedAt'],
                },
                order: ['id'],
            });
            res.status(200).send(types);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new TypeController();
