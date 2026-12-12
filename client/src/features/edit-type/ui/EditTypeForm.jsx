import { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { Form, Formik } from 'formik';
import {
    Avatar,
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    IconButton,
    Stack,
    TextField,
    Typography,
} from '@mui/material';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import PhotoCameraOutlinedIcon from '@mui/icons-material/PhotoCameraOutlined';

import { initialValues, typeSchema, updateTypeThunk } from '../../../entities/typesAdmin';
import CustomTypeIcon from '../../../shared/ui/icons/CustomTypeIcon';
import { baseUrlStatic } from '../../../shared/config';

function EditTypeForm({ values, onUpdated, onClose }) {
    const dispatch = useDispatch();

    const [isSubmitting, setIsSubmitting] = useState(false);

    const defaultValues = { ...initialValues, ...values };

    const fileInputRef = useRef(null);

    const [previewUrl, setPreviewUrl] = useState('');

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
            const { id, ...body } = values;
            const formData = new FormData();
            Object.entries(body).forEach(([key, value]) => {
                if (key === 'image') {
                    if (value instanceof File) formData.append(key, value);
                } else {
                    formData.append(key, String(value));
                }
            });
            await dispatch(updateTypeThunk({ id, formData })).unwrap();
            toast.success('Type updated');
            resetForm();
            onUpdated();
            onClose();
        } catch (error) {
            toast.error(typeof error === 'string' ? error : error?.message || 'Failed to update type');
        } finally {
            setIsSubmitting(false);
        }
    };

    const renderForm = ({ values, errors, touched, handleChange, handleBlur, isValid, dirty, setFieldValue }) => (
        <Form>
            <DialogTitle sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', pb: 1 }}>
                <Box>
                    <Typography
                        id="create-type-title"
                        variant="h6"
                        component="h6"
                        sx={{ fontWeight: 700 }}
                    >
                        Edit selected type
                    </Typography>
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 0.5 }}
                    >
                        Enter data for the exist type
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
                                        ? `${baseUrlStatic}/types/${values.image}`
                                        : undefined)
                                }
                                alt="Type photo preview"
                                sx={{
                                    width: 112,
                                    height: 112,
                                    bgcolor: 'action.hover',
                                    color: 'text.secondary',
                                    border: '1px dashed',
                                    borderColor: 'divider',
                                }}
                            >
                                {!previewUrl && <CustomTypeIcon sx={{ fontSize: 48 }} />}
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
                    <TextField
                        fullWidth
                        label="Title"
                        name="title"
                        value={values.title}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={Boolean(touched.title && errors.title)}
                        helperText={touched.title && errors.title ? errors.title : ' '}
                    />
                </Stack>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 3, pt: 0, gap: 1 }}>
                <Button
                    onClick={onClose}
                    color="inherit"
                >
                    Cancel
                </Button>
                <Button
                    type="submit"
                    variant="contained"
                    disabled={!dirty || !isValid || isSubmitting}
                >
                    {isSubmitting ? 'Edititng...' : 'Edit type'}
                </Button>
            </DialogActions>
        </Form>
    );

    return (
        <Dialog
            open
            onClose={onClose}
            fullWidth
            maxWidth="sm"
            aria-labelledby="edit-type-title"
            slotProps={{ paper: { sx: { borderRadius: 2, overflow: 'hidden' } } }}
        >
            <Formik
                initialValues={defaultValues}
                validationSchema={typeSchema}
                onSubmit={handleSubmit}
            >
                {renderForm}
            </Formik>
        </Dialog>
    );
}

export default EditTypeForm;
