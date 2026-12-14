import { useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-hot-toast';
import { Formik, Form } from 'formik';
import { Box } from '@mui/material';

import { updateUserThunk } from '../../../entities/user';
import { baseUrlStatic } from '../../../shared/config';
import { initialValues } from '../model/initialValues';
import { profileSchema } from '../model/validationSchema';
import ProfilePhotoField from './ProfilePhotoField';
import PersonalDetailsFields from './PersonalDetailsFields';
import ProfileSaveButton from './ProfileSaveButton';
import EmailChangeSection from './EmailChangeSection';

function ProfileForm() {
    const fileInputRef = useRef(null);
    const dispatch = useDispatch();

    const { data } = useSelector((state) => state.userData);

    const userValues = { ...initialValues, ...data };

    const handleSubmit = async (values, { setSubmitting }) => {
        const accessToken = localStorage.getItem('accessToken');

        if (!accessToken) {
            toast.error('Please sign in again to update your profile.');
            setSubmitting(false);
            return;
        }

        const formData = new FormData();
        ['fullName', 'phone', 'age', 'sex'].forEach((field) => {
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
            toast.error(typeof error === 'string' ? error : error?.message || 'Could not update your profile.');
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
                    <ProfilePhotoField
                        fileInputRef={fileInputRef}
                        imageSource={imageSource}
                        setFieldValue={setFieldValue}
                    />
                    <PersonalDetailsFields
                        values={values}
                        touched={touched}
                        errors={errors}
                        handleChange={handleChange}
                        handleBlur={handleBlur}
                    />
                </Box>
                <ProfileSaveButton
                    dirty={dirty}
                    isSubmitting={isSubmitting}
                />
                <EmailChangeSection currentEmail={values.email} />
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
