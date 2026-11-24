const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const router = require('./routers');

const { staticPath } = require('./config/staticConfig');
const {
    errorHandlers: { multerErrorHandler, validationErrorHandlerYup, dbErrorHandler, errorHandler },
} = require('./middlewares');

const app = express();

app.use(
    cors({
        origin: 'http://localhost:3000',
        credentials: true,
    }),
);

app.use(cookieParser());

app.use(express.static(staticPath));

app.use(express.json());

app.use('/', router);

app.use(multerErrorHandler);

app.use(validationErrorHandlerYup);

app.use(dbErrorHandler);

app.use(errorHandler);

module.exports = app;
