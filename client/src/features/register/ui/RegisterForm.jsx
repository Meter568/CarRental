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

function RegisterForm() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleClickShowPassword = () => {
        setShowPassword((visible) => !visible);
    };

    const handleClickShowConfirmPassword = () => {
        setShowConfirmPassword((visible) => !visible);
    };

    const handleSubmit = async (values, { setSubmitting, resetForm }) => {
        try {
            const { accessToken } = await dispatch(registerUserThunk(values)).unwrap();

            localStorage.setItem('accessToken', accessToken);

            toast.success('Registration completed');
            resetForm();
            navigate('/');
        } catch (error) {
            toast.error(error.message || 'Registration failed');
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
                    <Button
                        type="submit"
                        variant="contained"
                        color="secondary"
                        sx={{ py: 1.5, fontWeight: 'bold', fontSize: '18px' }}
                        disabled={!isValid || isSubmitting}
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
