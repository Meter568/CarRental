import {
    Avatar,
    Box,
    Button,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    Stack,
    TextField,
    Typography,
} from '@mui/material';
import PhotoCameraOutlinedIcon from '@mui/icons-material/PhotoCameraOutlined';
import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined';
import { Formik, Form } from 'formik';
import { useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-hot-toast';

import { updateUserThunk } from '../../../entities/user';
import { baseUrlStatic } from '../../../shared/config';
import { initialValues } from '../model/initialValues';
import { profileSchema } from '../model/validationSchema';

function ProfileForm() {
    const fileInputRef = useRef(null);
    const dispatch = useDispatch();

    const { data } = useSelector((state) => state.userData);

    const userValues = { ...initialValues, ...data };

    const handlePhotoSelect = (event, setFieldValue) => {
        const file = event.target.files?.[0];

        if (!file) {
            return;
        }

        const fileReader = new FileReader();
        fileReader.onload = () => {
            if (typeof fileReader.result === 'string') {
                setFieldValue('photo', fileReader.result);
            }
        };
        fileReader.readAsDataURL(file);
    };

    const handleSubmit = async (values, { setSubmitting }) => {
        const accessToken = localStorage.getItem('accessToken');

        if (!accessToken) {
            toast.error('Please sign in again to update your profile.');
            setSubmitting(false);
            return;
        }

        const formData = new FormData();
        ['fullName', 'email', 'phone', 'age', 'sex'].forEach((field) => {
            formData.append(field, values[field]);
        });

        const imageFile = fileInputRef.current?.files?.[0];
        if (imageFile) {
            formData.append('image', imageFile);
        }

        try {
            await dispatch(updateUserThunk({ formData, accessToken })).unwrap();
            toast.success('Profile updated successfully.');
        } catch (error) {
            toast.error(typeof error === 'string' ? error : 'Could not update your profile.');
        } finally {
            setSubmitting(false);
        }
    };

    const renderForm = ({ values, errors, touched, handleChange, handleBlur, dirty, setFieldValue, isSubmitting }) => {
        const imageSource = values.photo || (values.image ? `${baseUrlStatic}/users/${values.image}` : '');

        return (
            <Form>
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', sm: '220px minmax(0, 1fr)' },
                        gap: { xs: 3, sm: 4, md: 6 },
                        alignItems: 'start',
                    }}
                >
                    <Stack spacing={1.5}>
                        <Typography
                            variant="subtitle2"
                            sx={{ color: '#081627', fontWeight: 700 }}
                        >
                            Profile photo
                        </Typography>
                        <input
                            type="file"
                            accept="image/*"
                            ref={fileInputRef}
                            onChange={(event) => handlePhotoSelect(event, setFieldValue)}
                            style={{ display: 'none' }}
                        />
                        <Box
                            onClick={() => fileInputRef.current?.click()}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(event) => {
                                if (event.key === 'Enter' || event.key === ' ') {
                                    event.preventDefault();
                                    fileInputRef.current?.click();
                                }
                            }}
                            aria-label="Choose a profile photo"
                            sx={{
                                width: { xs: 144, sm: 200 },
                                aspectRatio: '1',
                                borderRadius: '10%',
                                overflow: 'hidden',
                                border: '1px solid #dce5df',
                                display: 'grid',
                                placeItems: 'center',
                                position: 'relative',
                                mx: { xs: 'auto', sm: 0 },
                                bgcolor: '#f1f5f2',
                                color: '#567064',
                                cursor: 'pointer',
                                transition: 'border-color 160ms ease, box-shadow 160ms ease',
                                '&:hover': {
                                    borderColor: '#35ad55',
                                    boxShadow: '0 0 0 4px rgba(53, 173, 85, 0.12)',
                                },
                                '&:focus-visible': {
                                    outline: '3px solid rgba(53, 173, 85, 0.35)',
                                    outlineOffset: 3,
                                },
                            }}
                        >
                            {imageSource ? (
                                <Box
                                    component="img"
                                    src={imageSource}
                                    alt="Profile"
                                    sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            ) : (
                                <Avatar
                                    sx={{ width: '100%', height: '100%', bgcolor: 'transparent', color: 'inherit' }}
                                >
                                    <PhotoCameraOutlinedIcon sx={{ fontSize: 42 }} />
                                </Avatar>
                            )}
                        </Box>
                        <Typography
                            variant="body2"
                            sx={{ color: '#6b7771', textAlign: { xs: 'center', sm: 'left' } }}
                        >
                            Choose a clear, recent photo
                        </Typography>
                    </Stack>

                    <Stack spacing={2.5}>
                        <Box>
                            <Typography
                                variant="h6"
                                sx={{ color: '#081627', fontWeight: 700 }}
                            >
                                Personal details
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{ color: '#6b7771', mt: 0.5 }}
                            >
                                Keep your contact information up to date.
                            </Typography>
                        </Box>
                        <Box
                            sx={{
                                display: 'grid',
                                gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
                                gap: 2,
                            }}
                        >
                            <Box>
                                <TextField
                                    fullWidth
                                    label="Full name"
                                    name="fullName"
                                    value={values.fullName}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={Boolean(touched.fullName && errors.fullName)}
                                    helperText={touched.fullName && errors.fullName ? errors.fullName : ' '}
                                />
                            </Box>
                            <Box>
                                <TextField
                                    fullWidth
                                    label="Email address"
                                    type="email"
                                    name="email"
                                    value={values.email}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={Boolean(touched.email && errors.email)}
                                    helperText={touched.email && errors.email ? errors.email : ' '}
                                />
                            </Box>
                            <Box>
                                <TextField
                                    fullWidth
                                    label="Phone"
                                    type="phone"
                                    name="phone"
                                    value={values.phone}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={Boolean(touched.phone && errors.phone)}
                                    helperText={touched.phone && errors.phone ? errors.phone : ' '}
                                />
                            </Box>
                            <Box>
                                <TextField
                                    fullWidth
                                    label="Age"
                                    type="number"
                                    name="age"
                                    value={values.age}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={Boolean(touched.age && errors.age)}
                                    helperText={touched.age && errors.age ? errors.age : ' '}
                                    slotProps={{ htmlInput: { min: 0 } }}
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
                            </Box>
                        </Box>
                    </Stack>
                </Box>

                <Stack
                    direction={{ xs: 'column-reverse', sm: 'row' }}
                    justifyContent="flex-end"
                    sx={{ mt: 4, pt: 2.5, borderTop: '1px solid #e8eeea' }}
                >
                    <Button
                        variant="contained"
                        type="submit"
                        disabled={!dirty || isSubmitting}
                        startIcon={<SaveOutlinedIcon />}
                        sx={{
                            minHeight: 44,
                            px: 2.5,
                            bgcolor: '#35ad55',
                            color: '#081627',
                            fontWeight: 700,
                            textTransform: 'none',
                            boxShadow: 'none',
                            '&:hover': { bgcolor: '#2d984a', boxShadow: 'none' },
                            '&.Mui-disabled': { bgcolor: '#e8eeea', color: '#98a39c' },
                        }}
                    >
                        {isSubmitting ? 'Saving...' : 'Save changes'}
                    </Button>
                </Stack>
            </Form>
        );
    };

    return (
        <Formik
            initialValues={userValues}
            validationSchema={profileSchema}
            enableReinitialize
            onSubmit={handleSubmit}
        >
            {renderForm}
        </Formik>
    );
}

export default ProfileForm;
