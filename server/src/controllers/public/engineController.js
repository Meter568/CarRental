const { Engine } = require('../../db/models');

class EngineController {
    async getEngines(req, res, next) {
        try {
            const engines = await Engine.findAll({
                raw: true,
                attributes: {
                    exclude: ['createdAt', 'updatedAt'],
                },
                order: ['id'],
            });
            res.status(200).send(engines);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new EngineController();
