import { useState } from 'react';
import { Form, Formik } from 'formik';
import {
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
    TextField,
    Typography,
} from '@mui/material';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';

import * as API from '../../../shared/api';
import { brandSchema, initialValues } from '../../../entities/brands';
import toast from 'react-hot-toast';

function CreateBrandForm({ countries = [], isLoadingCountries = false, onClose }) {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (values, { resetForm }) => {
        setIsSubmitting(true);
        try {
            await API.createBrand({ ...values, countryId: Number(values.countryId) });
            toast.success('Brand created');
            resetForm();
            onClose();
        } catch (error) {
            toast.error(error.message || 'Failed to create brand');
        } finally {
            setIsSubmitting(false);
        }
    };

    const renderForm = ({ values, errors, touched, handleChange, handleBlur, isValid, dirty }) => (
        <Form>
            <DialogTitle sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', pb: 1 }}>
                <Box>
                    <Typography
                        id="create-brand-title"
                        variant="h6"
                        component="h6"
                        sx={{ fontWeight: 700 }}
                    >
                        Add brand
                    </Typography>
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 0.5 }}
                    >
                        Enter data for the new brand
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
                <Box>
                    <TextField
                        fullWidth
                        label="Title"
                        name="title"
                        value={values.title}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={Boolean(touched.title && errors.title)}
                        helperText={touched.title && errors.title ? errors.title : ''}
                    />
                    <FormControl
                        fullWidth
                        margin="normal"
                        error={Boolean(touched.countryId && errors.countryId)}
                        disabled={isLoadingCountries || countries.length === 0}
                    >
                        <InputLabel id="create-brand-country-label">Country</InputLabel>
                        <Select
                            labelId="create-brand-country-label"
                            id="create-brand-country"
                            name="countryId"
                            label="Country"
                            value={values.countryId}
                            onChange={handleChange}
                            onBlur={handleBlur}
                        >
                            {countries.map((country) => (
                                <MenuItem
                                    key={country.id}
                                    value={String(country.id)}
                                >
                                    {country.title}
                                </MenuItem>
                            ))}
                        </Select>
                        <FormHelperText>
                            {touched.countryId && errors.countryId
                                ? errors.countryId
                                : isLoadingCountries
                                  ? 'Loading countries...'
                                  : countries.length === 0
                                    ? 'No countries available'
                                    : ''}
                        </FormHelperText>
                    </FormControl>
                </Box>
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
                    {isSubmitting ? 'Creating' : 'Create brand'}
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
            aria-labelledby="create-brand-title"
            slotProps={{ paper: { sx: { borderRadius: 2, overflow: 'hidden' } } }}
        >
            <Formik
                initialValues={initialValues}
                validationSchema={brandSchema}
                onSubmit={handleSubmit}
            >
                {renderForm}
            </Formik>
        </Dialog>
    );
}

export default CreateBrandForm;
