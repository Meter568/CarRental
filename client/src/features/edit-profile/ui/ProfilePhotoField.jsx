import { Avatar, Box, Stack, Typography } from '@mui/material';
import PhotoCameraOutlinedIcon from '@mui/icons-material/PhotoCameraOutlined';
import { toast } from 'react-hot-toast';

function ProfilePhotoField({ fileInputRef, imageSource, setFieldValue }) {
    const handlePhotoSelect = (event, setFieldValue) => {
        const file = event.target.files?.[0];

        if (!file) {
            return;
        }
        if (!/^image\/(png|jpeg|gif)$/.test(file.type)) {
            event.target.value = '';
            toast.error('Only PNG, JPEG and GIF photos are allowed.');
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

    return (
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
                    <Avatar sx={{ width: '100%', height: '100%', bgcolor: 'transparent', color: 'inherit' }}>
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
    );
}

export default ProfilePhotoField;
