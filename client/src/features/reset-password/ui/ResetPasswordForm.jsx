import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Visibility, VisibilityOff } from '@mui/icons-material';

import * as API from '../../../shared/api';
import { ErrorMessage, Form, Formik } from 'formik';
import { initialValues } from '../model/initialValues';
import { resetPasswordSchema } from '../model/validationSchema';
import { Box, Button, FormHelperText, IconButton, InputAdornment, Stack, TextField } from '@mui/material';

function ResetPasswordForm() {
    const navigate = useNavigate();

    const [codeSent, setCodeSent] = useState(false);

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [sendingCode, setSendingCode] = useState(false);

    const handleClickShowPassword = () => {
        setShowPassword((visible) => !visible);
    };

    const handleClickShowConfirmPassword = () => {
        setShowConfirmPassword((visible) => !visible);
    };

    const handleSendCode = async (email) => {
        try {
            setSendingCode(true);
            await API.sendForgetPasswordCode(email);
            setCodeSent(true);
            toast.success(`Password reset code sent to ${email}`);
        } catch (error) {
            toast.error(error.message || 'Failed to send code');
        } finally {
            setSendingCode(false);
        }
    };

    const handleSubmit = async (values, { setSubmitting, resetForm }) => {
        if (!/^\d{6}$/.test(values.code)) {
            toast.error('Enter the 6-digit reset password code');
            setSubmitting(false);
            return;
        }
        
        if (values.password !== values.confirmPassword) {
            toast.error('Passwords must match');
            setSubmitting(false);
            return;
        }

        try {
            await API.resetPassword(values);
            toast.success('Reset password completed');
            resetForm();
            navigate('/signin');
        } catch (error) {
            toast.error(error.response?.data?.[0]?.message || error.response?.data?.message || 'Reset password failed');
        } finally {
            setSubmitting(false);
        }
    };

    const renderForm = ({ values, isValid, isSubmitting, handleChange, handleBlur, errors, touched }) => (
        <Form>
            <Stack spacing={3}>
                {!codeSent && (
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
                )}
                {codeSent && (
                    <>
                        <Box>
                            <TextField
                                fullWidth
                                label="Reset password code"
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
                    </>
                )}
                {codeSent ? (
                    <>
                        <Button
                            type="button"
                            variant="outlined"
                            color="secondary"
                            sx={{ py: 1.5, fontWeight: 'bold', fontSize: '18px' }}
                            onClick={() => handleSendCode(values.email)}
                            disabled={sendingCode}
                        >
                            {sendingCode ? 'Sending code...' : 'Send code again'}
                        </Button>
                        <Button
                            type="submit"
                            variant="contained"
                            color="secondary"
                            sx={{ py: 1.5, fontWeight: 'bold', fontSize: '18px' }}
                            disabled={!isValid || isSubmitting || !/^\d{6}$/.test(values.code)}
                        >
                            {isSubmitting ? 'Resetting password...' : 'Reset password'}
                        </Button>
                    </>
                ) : (
                    <Button
                        type="button"
                        variant="contained"
                        color="secondary"
                        sx={{ py: 1.5, fontWeight: 'bold', fontSize: '18px' }}
                        onClick={() => handleSendCode(values.email)}
                        disabled={!isValid || sendingCode}
                    >
                        {sendingCode ? 'Sending code...' : 'Send code'}
                    </Button>
                )}
            </Stack>
        </Form>
    );

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={resetPasswordSchema}
            onSubmit={handleSubmit}
            enableReinitialize
        >
            {renderForm}
        </Formik>
    );
}

export default ResetPasswordForm;
