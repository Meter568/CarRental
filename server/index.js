const http = require('http');

require('dotenv').config();

const app = require('./src/app');
const db = require('./src/db/models');

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

const dbCheck = async () => {
    try {
        await db.sequelize.authenticate();
        console.log(`Connection with DB ${process.env.DB_NAME.toUpperCase()} has been successfully done!`);
    } catch (error) {
        console.log(error);
    }
};

dbCheck();

server.listen(PORT, () => console.log(`Server is running at http://localhost:${PORT}`));
