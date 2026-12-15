import { useState } from 'react';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { Box, Button, Collapse, Stack, TextField, Typography } from '@mui/material';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';

import * as API from '../../../shared/api';
import { refreshUserThunk } from '../../../entities/user';

function EmailChangeSection({ currentEmail }) {
    const dispatch = useDispatch();
    const [isOpen, setIsOpen] = useState(false);
    const [code, setCode] = useState('');
    const [newEmail, setNewEmail] = useState('');
    const [sendingCode, setSendingCode] = useState(false);
    const [confirming, setConfirming] = useState(false);

    const handleSendCode = async () => {
        try {
            setSendingCode(true);
            await API.sendChangeEmailCode();
            setIsOpen(true);
            toast.success(`Confirmation code sent to ${currentEmail}`);
        } catch (error) {
            toast.error(error.message || 'Could not send the confirmation code');
        } finally {
            setSendingCode(false);
        }
    };

    const handleConfirm = async () => {
        if (!/^\d{6}$/.test(code)) {
            toast.error('Enter the 6-digit confirmation code');
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail.trim())) {
            toast.error('Enter a valid new email address');
            return;
        }

        try {
            setConfirming(true);
            await API.changeEmail({ code, email: newEmail.trim() });
            await dispatch(refreshUserThunk()).unwrap();
            toast.success('Email address changed successfully');
            setCode('');
            setNewEmail('');
            setIsOpen(false);
        } catch (error) {
            toast.error(typeof error === 'string' ? error : error?.message || 'Could not change email');
        } finally {
            setConfirming(false);
        }
    };

    return (
        <Box
            sx={{
                mt: 3,
                pt: 3,
                borderTop: '1px solid #e8eeea',
            }}
        >
            <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                sx={{ justifyContent: 'space-between', alignItems: { xs: 'stretch', sm: 'center' } }}
            >
                <Box>
                    <Typography sx={{ color: '#081627', fontWeight: 700 }}>Email address</Typography>
                    <Typography
                        variant="body2"
                        sx={{ color: '#6b7771', mt: 0.25 }}
                    >
                        Sent confirmation code to {currentEmail}
                    </Typography>
                </Box>
                {!isOpen && (
                    <Button
                        variant="outlined"
                        type="button"
                        startIcon={<EmailOutlinedIcon />}
                        onClick={handleSendCode}
                        disabled={sendingCode}
                        sx={{
                            minHeight: 44,
                            px: 2.5,
                            borderColor: '#cbd8d0',
                            color: '#1f7a3a',
                            fontWeight: 700,
                            textTransform: 'none',
                            '&:hover': { borderColor: '#35ad55', bgcolor: '#edf8ef' },
                        }}
                    >
                        {sendingCode ? 'Sending...' : 'I want to change email'}
                    </Button>
                )}
            </Stack>

            <Collapse in={isOpen}>
                <Stack
                    spacing={2}
                    sx={{
                        mt: 2.5,
                        p: { xs: 2, sm: 2.5 },
                        borderRadius: '8px',
                        bgcolor: '#f7faf8',
                        border: '1px solid #e3eae5',
                    }}
                >
                    <TextField
                        fullWidth
                        label="Confirmation code"
                        name="emailChangeCode"
                        value={code}
                        onChange={(event) => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))}
                        placeholder="000000"
                        slotProps={{
                            htmlInput: {
                                inputMode: 'numeric',
                                maxLength: 6,
                            },
                        }}
                    />
                    <TextField
                        fullWidth
                        label="New email address"
                        name="newEmail"
                        type="email"
                        value={newEmail}
                        onChange={(event) => setNewEmail(event.target.value)}
                    />
                    <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        spacing={1.5}
                    >
                        <Button
                            variant="contained"
                            type="button"
                            onClick={handleConfirm}
                            disabled={confirming}
                            sx={{
                                minHeight: 44,
                                px: 2.5,
                                bgcolor: '#35ad55',
                                color: '#081627',
                                fontWeight: 700,
                                textTransform: 'none',
                                boxShadow: 'none',
                                '&:hover': { bgcolor: '#2d984a', boxShadow: 'none' },
                            }}
                        >
                            {confirming ? 'Confirming...' : 'Confirm email change'}
                        </Button>
                        <Button
                            variant="text"
                            type="button"
                            onClick={() => setIsOpen(false)}
                            disabled={confirming}
                            sx={{ color: '#6b7771', textTransform: 'none', fontWeight: 700 }}
                        >
                            Cancel
                        </Button>
                    </Stack>
                </Stack>
            </Collapse>
        </Box>
    );
}

export default EmailChangeSection;
