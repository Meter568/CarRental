# CarRental

A full-stack car rental application that allows users to browse available vehicles and manage car rentals.

## Stack

### Client

- JavaScript
- React
- React Router
- Redux Toolkit
- React Redux
- Material UI
- React Hot Toast
- Formik
- Yup
- Axios
- Query String

### Server

- Node.js
- Express.js
- Sequelize
- Multer
- JSON Web Token (JWT)
- Bcrypt
- Cookie Parser
- Cors
- Dotenv
- Http-errors
- Yup

### DB

PostgreSQL

## Environment Variables

Create a .env file in the server directory and add the following environment variables:

```env
PORT=5000
DB_HOST=127.0.0.1
DB_NAME=car_rental
DB_PASSWORD=
DB_USER=postgres
DB_PORT=5432
STATIC_PATH=public
JWT_ACCESS_SECRET=
JWT_REFRESH_SECRET=
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER=
SMTP_PASSWORD=
```

### JWT Configuration

Set your secret keys for generating and verifying access and refresh tokens.

### SMTP Configuration

- SMTP_USER - your email address.
- SMTP_PASSWORD - your email app password.

Make sure to use an app password instead of your regular email account password.

## Running with Docker

1. Make sure Docker and Docker Compose are installed.
2. Create and configure the .env file.
3. Make the startup script executable:

```bash
chmod 764 start.sh
```

4. Start the application:

```bash
./start.sh
```

## Application URLs

After successfully starting the containers:

- Client: http://localhost:3000
- Server: http://localhost:5000
