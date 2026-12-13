const VERIFICATION_CODE_TYPES = Object.freeze({
    REGISTRATION: 'registration',
    PASSWORD_RESET: 'password_reset',
    EMAIL_CHANGE: 'email_change',
});

const USER_SEX = Object.freeze({
    MALE: 'male',
    FEMALE: 'female',
    OTHER: 'other',
});

const USER_ROLES = Object.freeze({
    OWNER: 'owner',
    ADMIN: 'admin',
    USER: 'user',
});

const RENTAL_STATUS = Object.freeze({
    PENDING: 'pending',
    CONFIRMED: 'confirmed',
    ACTIVE: 'active',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled',
});

const PAYMENT_STATUS = Object.freeze({
    PENDING: 'pending',
    SUCCEEDED: 'succeeded',
    CANCELLED: 'cancelled',
});

const PAYMENT_METHOD = Object.freeze({
    CASH: 'cash',
});

module.exports = {
    VERIFICATION_CODE_TYPES,
    USER_SEX,
    USER_ROLES,
    RENTAL_STATUS,
    PAYMENT_STATUS,
    PAYMENT_METHOD,
};
