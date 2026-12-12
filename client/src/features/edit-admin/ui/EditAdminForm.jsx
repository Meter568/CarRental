import { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import {
    Avatar,
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    FormHelperText,
    IconButton,
    InputLabel,
    MenuItem,
    Select,
    Stack,
    TextField,
    Typography,
} from '@mui/material';
import { Form, Formik } from 'formik';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import PhotoCameraOutlinedIcon from '@mui/icons-material/PhotoCameraOutlined';

import { initialValues } from '../model/initialValues';
import { profileSchema } from '../model/validationSchema';
import { updateAdminThunk } from '../../../entities/admins/model/adminsSlice';
import { baseUrlStatic } from '../../../shared/config';

function EditAdminForm({ values, onUpdated, onClose }) {
    const dispatch = useDispatch();

    const fileInputRef = useRef(null);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [previewUrl, setPreviewUrl] = useState('');

    const [isHidePassword, setIsHidePassword] = useState(true);

    const defaultValues = { ...initialValues, ...values };

    useEffect(() => {
        return () => {
            if (previewUrl) {
                URL.revokeObjectURL(previewUrl);
            }
        };
    }, [previewUrl]);

    const handleImageSelect = (event, setFieldValue) => {
        const file = event.currentTarget.files?.[0];
        if (!file) return;

        setFieldValue('image', file);
        setPreviewUrl(URL.createObjectURL(file));
    };

    const handleSubmit = async (values, { resetForm }) => {
        setIsSubmitting(true);
        try {
            const formData = new FormData();
            Object.entries(values).forEach(([key, value]) => {
                if (key === 'image') {
                    if (value instanceof File) {
                        formData.append('image', value);
                    }
                } else if (value !== null && value !== undefined) {
                    formData.append(key, String(value));
                }
            });

            await dispatch(updateAdminThunk({ id: values.id, adminData: formData })).unwrap();
            toast.success('Admin updated');
            onUpdated();
            resetForm();
            onClose();
        } catch (error) {
            toast.error(typeof error === 'string' ? error : error?.message || 'Could not update admin');
        } finally {
            setIsSubmitting(false);
        }
    };

    const renderForm = ({ values, errors, touched, handleChange, handleBlur, isValid, dirty, setFieldValue }) => (
        <Form>
            <DialogTitle sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', pb: 1 }}>
                <Box>
                    <Typography
                        id="create-user-title"
                        variant="h6"
                        sx={{ fontWeight: 700 }}
                    >
                        Edit selected admin
                    </Typography>
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 0.5 }}
                    >
                        Enter the details for the update account.
                    </Typography>
                </Box>
                <IconButton
                    aria-label="Close"
                    onClick={onClose}
                    edge="end"
                    size="small"
                >
                    <CloseOutlinedIcon />
                </IconButton>
            </DialogTitle>
            <DialogContent sx={{ pt: '16px !important' }}>
                <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={3}
                    alignItems={{ xs: 'stretch', sm: 'flex-start' }}
                >
                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: 1.5,
                            width: { xs: '100%', sm: 150 },
                            flexShrink: 0,
                        }}
                    >
                        <Box
                            component="button"
                            type="button"
                            aria-label="Choose user photo"
                            onClick={() => fileInputRef.current?.click()}
                            sx={{
                                position: 'relative',
                                display: 'block',
                                p: 0,
                                border: 0,
                                borderRadius: '50%',
                                bgcolor: 'transparent',
                                cursor: 'pointer',
                                '&:focus-visible': {
                                    outline: '3px solid',
                                    outlineColor: 'primary.main',
                                    outlineOffset: 3,
                                },
                            }}
                        >
                            <Avatar
                                src={
                                    previewUrl ||
                                    (values.image && typeof values.image === 'string'
                                        ? `${baseUrlStatic}/users/${values.image}`
                                        : undefined)
                                }
                                alt="User photo preview"
                                sx={{
                                    width: 112,
                                    height: 112,
                                    bgcolor: 'action.hover',
                                    color: 'text.secondary',
                                    border: '1px dashed',
                                    borderColor: 'divider',
                                }}
                            >
                                {!previewUrl && <PersonOutlineOutlinedIcon sx={{ fontSize: 48 }} />}
                            </Avatar>
                            <Box
                                sx={{
                                    position: 'absolute',
                                    right: 0,
                                    bottom: 0,
                                    display: 'grid',
                                    placeItems: 'center',
                                    width: 34,
                                    height: 34,
                                    border: '2px solid',
                                    borderColor: 'background.paper',
                                    borderRadius: '50%',
                                    bgcolor: 'primary.main',
                                    color: 'primary.contrastText',
                                    boxShadow: 1,
                                }}
                            >
                                <PhotoCameraOutlinedIcon fontSize="small" />
                            </Box>
                        </Box>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/png,image/jpeg,image/gif"
                            hidden
                            onChange={(event) => handleImageSelect(event, setFieldValue)}
                        />
                        <Typography
                            variant="caption"
                            color="text.secondary"
                        >
                            PNG, JPG or GIF
                        </Typography>
                    </Box>
                    <Stack
                        spacing={2}
                        sx={{ flex: 1, minWidth: 0 }}
                    >
                        <TextField
                            fullWidth
                            label="Full name"
                            name="fullName"
                            value={values.fullName}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={Boolean(touched.fullName && errors.fullName)}
                            helperText={touched.fullName && errors.fullName ? errors.fullName : ' '}
                            autoFocus
                        />
                        <TextField
                            fullWidth
                            label="Email"
                            name="email"
                            type="email"
                            value={values.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={Boolean(touched.email && errors.email)}
                            helperText={touched.email && errors.email ? errors.email : ' '}
                        />
                        <TextField
                            fullWidth
                            label="Phone"
                            name="phone"
                            value={values.phone}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={Boolean(touched.phone && errors.phone)}
                            helperText={touched.phone && errors.phone ? errors.phone : ' '}
                        />
                        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                            <TextField
                                fullWidth
                                label="Age"
                                name="age"
                                type="number"
                                value={values.age}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={Boolean(touched.age && errors.age)}
                                helperText={touched.age && errors.age ? errors.age : ' '}
                                slotProps={{ htmlInput: { min: 1, max: 120 } }}
                            />
                            <FormControl
                                fullWidth
                                error={Boolean(touched.sex && errors.sex)}
                            >
                                <InputLabel id="create-user-sex-label">Sex</InputLabel>
                                <Select
                                    labelId="create-user-sex-label"
                                    label="Sex"
                                    name="sex"
                                    value={values.sex}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                >
                                    <MenuItem value="male">Male</MenuItem>
                                    <MenuItem value="female">Female</MenuItem>
                                    <MenuItem value="other">Other</MenuItem>
                                </Select>
                                <FormHelperText>{touched.sex && errors.sex ? errors.sex : ' '}</FormHelperText>
                            </FormControl>
                        </Box>
                        {!isHidePassword && (
                            <TextField
                                fullWidth
                                label="Password"
                                name="password"
                                type="password"
                                value={values.password}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={Boolean(touched.password && errors.password)}
                                helperText={touched.password && errors.password ? errors.password : ' '}
                            />
                        )}
                    </Stack>
                </Stack>
            </DialogContent>
            <DialogActions
                sx={{
                    px: 3,
                    pb: 3,
                    pt: 0,
                    gap: 1,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}
            >
                <Button
                    onClick={() => setIsHidePassword((state) => !state)}
                    color="inherit"
                >
                    {isHidePassword
                        ? 'The admin has forgotten password'
                        : `Oh, ${values.sex === 'male' ? 'he' : values.sex === 'female' ? 'she' : 'it'} remembered`}
                </Button>
                <Box>
                    <Button
                        type="submit"
                        variant="contained"
                        disabled={!dirty || !isValid || isSubmitting}
                    >
                        {isSubmitting ? 'Editing...' : 'Edit admin'}
                    </Button>
                </Box>
            </DialogActions>
        </Form>
    );

    return (
        <Dialog
            open
            onClose={onClose}
            fullWidth
            maxWidth="sm"
            aria-labelledby="edit-admin-title"
            slotProps={{ paper: { sx: { borderRadius: 2, overflow: 'hidden' } } }}
        >
            <Formik
                initialValues={defaultValues}
                validationSchema={profileSchema}
                onSubmit={handleSubmit}
            >
                {renderForm}
            </Formik>
        </Dialog>
    );
}

export default EditAdminForm;
