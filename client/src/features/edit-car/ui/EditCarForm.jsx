import { useEffect, useRef, useState } from 'react';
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
    Step,
    StepLabel,
    Stepper,
    Typography,
} from '@mui/material';
import PhotoCameraOutlinedIcon from '@mui/icons-material/PhotoCameraOutlined';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';

import { carSchema, initialValues, updateCarThunk, GeneralStep, ParametersStep } from '../../../entities/carsAdmin';
import { useDispatch } from 'react-redux';
import { baseUrlStatic } from '../../../shared/config';

const CAR_FORM_STEPS = [
    { label: 'General', fields: ['brandId', 'model', 'typeId', 'year', 'color'] },
    {
        label: 'Parameters',
        fields: ['engineId', 'transmissionId', 'seats', 'vin', 'licensePlate', 'pricePerDay', 'description'],
    },
];

function EditCarForm({
    brands = [],
    isLoadingBrands = false,
    types = [],
    isLoadingTypes = false,
    engines = [],
    isLoadingEngines = false,
    transmissions = [],
    isLoadingTransmissions = false,
    values,
    onUpdated,
    onClose,
}) {
    const dispatch = useDispatch();

    const [isSubmitting, setIsSubmitting] = useState(false);

    const [activeStep, setActiveStep] = useState(0);

    const fileInputRef = useRef(null);

    const [previewUrl, setPreviewUrl] = useState('');

    const defaultValues = {
        ...initialValues,
        ...values,
    };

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
        if (activeStep !== CAR_FORM_STEPS.length - 1) return;

        setIsSubmitting(true);
        try {
            const formData = new FormData();
            Object.entries(values).forEach(([key, value]) => {
                if (key === 'image') {
                    if (value instanceof File) formData.append(key, value);
                } else if (value !== '' && value != null) {
                    formData.append(key, String(value));
                }
            });
            await dispatch(updateCarThunk({ id: values.id, formData })).unwrap();
            toast.success('Car updated');
            resetForm();
            onUpdated();
            onClose();
        } catch (error) {
            toast.error(typeof error === 'string' ? error : error?.message || 'Failed to update car');
        } finally {
            setIsSubmitting(false);
        }
    };

    const renderForm = ({
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        isValid,
        dirty,
        setFieldValue,
        setTouched,
        validateForm,
    }) => {
        const handleNextStep = async () => {
            const formErrors = await validateForm();
            const currentFields = CAR_FORM_STEPS[activeStep].fields;
            const hasCurrentStepErrors = currentFields.some((field) => formErrors[field]);

            setTouched(
                {
                    ...touched,
                    ...Object.fromEntries(currentFields.map((field) => [field, true])),
                },
                false,
            );

            if (!hasCurrentStepErrors) {
                setActiveStep((step) => step + 1);
            }
        };

        return (
            <Form>
                <DialogTitle sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', pb: 1 }}>
                    <Box>
                        <Typography
                            id="create-car-title"
                            variant="h6"
                            component="h6"
                            sx={{ fontWeight: 700 }}
                        >
                            Edit car
                        </Typography>
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mt: 0.5 }}
                        >
                            Update car details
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
                    <Stack spacing={3}>
                        <Box
                            sx={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: 1.5,
                                width: '100%',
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
                                    borderRadius: 1,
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
                                            ? `${baseUrlStatic}/cars/${values.image}`
                                            : undefined)
                                    }
                                    alt="Car photo preview"
                                    sx={{
                                        width: 300,
                                        height: 150,
                                        borderRadius: 1,
                                        bgcolor: 'action.hover',
                                        color: 'text.secondary',
                                        border: '1px dashed',
                                        borderColor: 'divider',
                                    }}
                                >
                                    {!previewUrl && <Typography variant="body2">Choose car photo</Typography>}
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
                        <Stepper
                            activeStep={activeStep}
                            alternativeLabel
                            sx={{ mb: 1 }}
                        >
                            {CAR_FORM_STEPS.map((step) => (
                                <Step key={step.label}>
                                    <StepLabel>{step.label}</StepLabel>
                                </Step>
                            ))}
                        </Stepper>
                        {activeStep === 0 && (
                            <GeneralStep
                                brands={brands}
                                isLoadingBrands={isLoadingBrands}
                                types={types}
                                isLoadingTypes={isLoadingTypes}
                                values={values}
                                errors={errors}
                                touched={touched}
                                handleChange={handleChange}
                                handleBlur={handleBlur}
                            />
                        )}
                        {activeStep === 1 && (
                            <ParametersStep
                                engines={engines}
                                isLoadingEngines={isLoadingEngines}
                                transmissions={transmissions}
                                isLoadingTransmissions={isLoadingTransmissions}
                                values={values}
                                errors={errors}
                                touched={touched}
                                handleChange={handleChange}
                                handleBlur={handleBlur}
                            />
                        )}
                    </Stack>
                </DialogContent>
                <DialogActions sx={{ px: 3, pb: 3, pt: 0, gap: 1 }}>
                    <Button
                        type="button"
                        color="inherit"
                        onClick={onClose}
                    >
                        Cancel
                    </Button>
                    {activeStep > 0 && (
                        <Button
                            type="button"
                            color="inherit"
                            disabled={isSubmitting}
                            onClick={() => setActiveStep((step) => step - 1)}
                        >
                            Back
                        </Button>
                    )}
                    {activeStep < CAR_FORM_STEPS.length - 1 ? (
                        <Button
                            type="button"
                            variant="contained"
                            disabled={isSubmitting}
                            onClick={handleNextStep}
                        >
                            Next
                        </Button>
                    ) : (
                        <Button
                            key="Edit"
                            type="submit"
                            variant="contained"
                            disabled={!dirty || !isValid || isSubmitting}
                        >
                            {isSubmitting ? 'Editing...' : 'Edit car'}
                        </Button>
                    )}
                </DialogActions>
            </Form>
        );
    };

    return (
        <Dialog
            open
            onClose={onClose}
            fullWidth
            maxWidth="sm"
            aria-labelledby="create-car"
            slotProps={{ paper: { sx: { borderRadius: 2, overflow: 'hidden' } } }}
        >
            <Formik
                initialValues={defaultValues}
                validationSchema={carSchema}
                onSubmit={handleSubmit}
            >
                {renderForm}
            </Formik>
        </Dialog>
    );
}

export default EditCarForm;
