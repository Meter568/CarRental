import { useState } from 'react';
import toast from 'react-hot-toast';
import { Form, Formik } from 'formik';
import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    IconButton,
    TextField,
    Typography,
} from '@mui/material';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';

import * as API from '../../../shared/api';
import { initialValues, transmissionSchema } from '../../../entities/transmissions';

function CreateTransmissionForm({ onClose }) {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (values, { resetForm }) => {
        setIsSubmitting(true);
        try {
            await API.createTransmission(values);
            toast.success('Transmission created');
            resetForm();
            onClose();
        } catch (error) {
            toast.error(error.message || 'Failed to create transmission');
        } finally {
            setIsSubmitting(false);
        }
    };

    const renderForm = ({ values, errors, touched, handleChange, handleBlur, isValid, dirty }) => (
        <Form>
            <DialogTitle sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', pb: 1 }}>
                <Box>
                    <Typography
                        id="create-transmission-title"
                        variant="h6"
                        component="h6"
                        sx={{ fontWeight: 700 }}
                    >
                        Add transmission
                    </Typography>
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 0.5 }}
                    >
                        Enter title for the new transmission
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
                        helperText={touched.title && errors.title ? errors.title : ' '}
                    />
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
                    {isSubmitting ? 'Creating...' : 'Create transmission'}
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
            aria-labelledby="create-transmission-title"
            slotProps={{ paper: { sx: { borderRadius: 2, overflow: 'hidden' } } }}
        >
            <Formik
                initialValues={initialValues}
                validationSchema={transmissionSchema}
                onSubmit={handleSubmit}
            >
                {renderForm}
            </Formik>
        </Dialog>
    );
}

export default CreateTransmissionForm;
