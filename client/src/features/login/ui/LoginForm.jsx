import { ErrorMessage, Form, Formik } from 'formik';
import { Box, Button, FormHelperText, IconButton, InputAdornment, Stack, TextField, Typography } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

import { initialValues } from '../model/initialValues';
import { loginSchema } from '../model/validationSchema';
import { useDispatch } from 'react-redux';
import { loginUserThunk } from '../../../entities/user/model/userSlice';
import toast from 'react-hot-toast';

function LoginForm() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const handleClickShowPassword = () => {
        setShowPassword((visible) => !visible);
    };

    const handleSubmit = async (values, { setSubmitting, resetForm }) => {
        try {
            const { accessToken } = await dispatch(loginUserThunk(values)).unwrap();

            localStorage.setItem('accessToken', accessToken);

            toast.success('Login successful');
            resetForm();
            navigate('/');
        } catch (error) {
            toast.error(error.message || 'Login failed');
        } finally {
            setSubmitting(false);
        }
    };

    const renderForm = ({ values, isValid, isSubmitting, handleChange, handleBlur, errors, touched }) => {
        return (
            <Form>
                <Stack spacing={3}>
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
                    <Link
                        to="#"
                        style={{ color: 'inherit' }}
                    >
                        Forgot your password?
                    </Link>
                    <Button
                        type="submit"
                        variant="contained"
                        color="secondary"
                        sx={{ py: 1.5, fontWeight: 'bold', fontSize: '18px' }}
                        disabled={!isValid || isSubmitting}
                    >
                        {isSubmitting ? 'Signing in...' : 'Sign in'}
                    </Button>
                    <Typography
                        variant="p"
                        align="center"
                    >
                        Don't have an account?{' '}
                        <Link
                            to="/signup"
                            style={{ color: 'inherit', textAlign: 'center' }}
                        >
                            Sign up
                        </Link>
                    </Typography>
                </Stack>
            </Form>
        );
    };

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={loginSchema}
            onSubmit={handleSubmit}
            enableReinitialize
        >
            {renderForm}
        </Formik>
    );
}

export default LoginForm;
