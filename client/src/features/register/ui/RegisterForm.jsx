import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { ErrorMessage, Form, Formik } from 'formik';
import {
    Box,
    Button,
    FormControl,
    FormHelperText,
    IconButton,
    InputAdornment,
    InputLabel,
    MenuItem,
    Select,
    Stack,
    TextField,
    Typography,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';

import { initialValues } from '../model/initialValues';
import { registerSchema } from '../model/validationSchema';
import { registerUserThunk } from '../../../entities/user';
import { sendRegistrationCode } from '../../../shared/api';

function RegisterForm() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [codeSent, setCodeSent] = useState(false);
    const [sendingCode, setSendingCode] = useState(false);

    const handleClickShowPassword = () => {
        setShowPassword((visible) => !visible);
    };

    const handleClickShowConfirmPassword = () => {
        setShowConfirmPassword((visible) => !visible);
    };

    const handleSubmit = async (values, { setSubmitting, resetForm }) => {
        if (!/^\d{6}$/.test(values.code)) {
            toast.error('Enter the 6-digit confirmation code');
            setSubmitting(false);
            return;
        }

        try {
            await dispatch(registerUserThunk(values)).unwrap();

            toast.success('Registration completed');
            resetForm();
            navigate('/');
        } catch (error) {
            toast.error(error.message || 'Registration failed');
        } finally {
            setSubmitting(false);
        }
    };

    const handleSendCode = async (email) => {
        try {
            setSendingCode(true);
            await sendRegistrationCode(email);
            setCodeSent(true);
            toast.success(`Confirmation code sent to ${email}`);
        } catch (error) {
            toast.error(error.response?.data?.[0]?.message || error.response?.data?.message || 'Failed to send code');
        } finally {
            setSendingCode(false);
        }
    };

    const renderForm = ({ values, isValid, isSubmitting, handleChange, handleBlur, errors, touched }) => {
        return (
            <Form>
                <Stack spacing={3}>
                    <Box>
                        <TextField
                            fullWidth
                            label="Full name"
                            variant="outlined"
                            name="fullName"
                            value={values.fullName}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={Boolean(touched.fullName && errors.fullName)}
                        />
                        <ErrorMessage
                            name="fullName"
                            render={(message) => (
                                <FormHelperText
                                    error
                                    sx={{ mt: 0.75, mx: 1, fontSize: '0.8rem', fontWeight: 500 }}
                                >
                                    {message}
                                </FormHelperText>
                            )}
                        />
                    </Box>
                    <Box>
                        <TextField
                            fullWidth
                            label="Age"
                            variant="outlined"
                            name="age"
                            value={values.age}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={Boolean(touched.age && errors.age)}
                        />
                        <ErrorMessage
                            name="age"
                            render={(message) => (
                                <FormHelperText
                                    error
                                    sx={{ mt: 0.75, mx: 1, fontSize: '0.8rem', fontWeight: 500 }}
                                >
                                    {message}
                                </FormHelperText>
                            )}
                        />
                    </Box>
                    <Box>
                        <TextField
                            fullWidth
                            label="Email"
                            variant="outlined"
                            name="email"
                            value={values.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={Boolean(touched.email && errors.email)}
                        />
                        <ErrorMessage
                            name="email"
                            render={(message) => (
                                <FormHelperText
                                    error
                                    sx={{ mt: 0.75, mx: 1, fontSize: '0.8rem', fontWeight: 500 }}
                                >
                                    {message}
                                </FormHelperText>
                            )}
                        />
                    </Box>
                    <Box>
                        <TextField
                            fullWidth
                            label="Phone"
                            variant="outlined"
                            name="phone"
                            value={values.phone}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={Boolean(touched.phone && errors.phone)}
                        />
                        <ErrorMessage
                            name="phone"
                            render={(message) => (
                                <FormHelperText
                                    error
                                    sx={{ mt: 0.75, mx: 1, fontSize: '0.8rem', fontWeight: 500 }}
                                >
                                    {message}
                                </FormHelperText>
                            )}
                        />
                    </Box>
                    <Box>
                        <FormControl fullWidth>
                            <InputLabel id="profile-sex-label">Sex</InputLabel>
                            <Select
                                labelId="profile-sex-label"
                                value={values.sex}
                                label="Sex"
                                name="sex"
                                onChange={handleChange}
                                onBlur={handleBlur}
                            >
                                <MenuItem value="male">Male</MenuItem>
                                <MenuItem value="female">Female</MenuItem>
                                <MenuItem value="helicopter">Helicopter</MenuItem>
                            </Select>
                        </FormControl>
                        <ErrorMessage
                            name="sex"
                            render={(message) => (
                                <FormHelperText
                                    error
                                    sx={{ mt: 0.75, mx: 1, fontSize: '0.8rem', fontWeight: 500 }}
                                >
                                    {message}
                                </FormHelperText>
                            )}
                        />
                    </Box>
                    <Box>
                        <TextField
                            fullWidth
                            label="Password"
                            variant="outlined"
                            name="password"
                            type={showPassword ? 'text' : 'password'}
                            value={values.password}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={Boolean(touched.password && errors.password)}
                            slotProps={{
                                input: {
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                type="button"
                                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                                                onClick={handleClickShowPassword}
                                                edge="end"
                                            >
                                                {showPassword ? <VisibilityOff /> : <Visibility />}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                },
                            }}
                        />
                        <ErrorMessage
                            name="password"
                            render={(message) => (
                                <FormHelperText
                                    error
                                    sx={{ mt: 0.75, mx: 1, fontSize: '0.8rem', fontWeight: 500 }}
                                >
                                    {message}
                                </FormHelperText>
                            )}
                        />
                    </Box>
                    <Box>
                        <TextField
                            fullWidth
                            label="Confirm password"
                            variant="outlined"
                            name="confirmPassword"
                            type={showConfirmPassword ? 'text' : 'password'}
                            value={values.confirmPassword}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={Boolean(touched.confirmPassword && errors.confirmPassword)}
                            slotProps={{
                                input: {
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                type="button"
                                                aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                                                onClick={handleClickShowConfirmPassword}
                                                edge="end"
                                            >
                                                {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                },
                            }}
                        />
                        <ErrorMessage
                            name="confirmPassword"
                            render={(message) => (
                                <FormHelperText
                                    error
                                    sx={{ mt: 0.75, mx: 1, fontSize: '0.8rem', fontWeight: 500 }}
                                >
                                    {message}
                                </FormHelperText>
                            )}
                        />
                    </Box>
                    {codeSent && (
                        <Box>
                            <TextField
                                fullWidth
                                label="Confirmation code"
                                variant="outlined"
                                name="code"
                                inputProps={{ inputMode: 'numeric', maxLength: 6 }}
                                value={values.code}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={Boolean(touched.code && errors.code)}
                            />
                            <ErrorMessage
                                name="code"
                                render={(message) => (
                                    <FormHelperText
                                        error
                                        sx={{ mt: 0.75, mx: 1, fontSize: '0.8rem', fontWeight: 500 }}
                                    >
                                        {message}
                                    </FormHelperText>
                                )}
                            />
                        </Box>
                    )}
                    {values.email !== '' && (
                        <Button
                            type="button"
                            variant="contained"
                            color="secondary"
                            sx={{ py: 1.5, fontWeight: 'bold', fontSize: '18px' }}
                            onClick={() => handleSendCode(values.email)}
                            disabled={sendingCode || !isValid}
                        >
                            {sendingCode ? 'Sending code...' : codeSent ? 'Send code again' : 'Send code'}
                        </Button>
                    )}
                    <Button
                        type="submit"
                        variant="contained"
                        color="secondary"
                        sx={{ py: 1.5, fontWeight: 'bold', fontSize: '18px' }}
                        disabled={!isValid || isSubmitting || !codeSent || !/^\d{6}$/.test(values.code)}
                    >
                        {isSubmitting ? 'Signing up...' : 'Sign up'}
                    </Button>
                    <Typography
                        variant="p"
                        align="center"
                    >
                        Already have an account?{' '}
                        <Link
                            to="/signin"
                            style={{ color: 'inherit', textAlign: 'center' }}
                        >
                            Sign in
                        </Link>
                    </Typography>
                </Stack>
            </Form>
        );
    };
    return (
        <Formik
            initialValues={initialValues}
            validationSchema={registerSchema}
            onSubmit={handleSubmit}
            enableReinitialize
        >
            {renderForm}
        </Formik>
    );
}

export default RegisterForm;
