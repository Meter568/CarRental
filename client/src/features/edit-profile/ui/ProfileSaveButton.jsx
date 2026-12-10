import { Button, Stack } from '@mui/material';
import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined';

function ProfileSaveButton({ dirty, isSubmitting }) {
    return (
        <Stack
            direction={{ xs: 'column-reverse', sm: 'row' }}
            sx={{ mt: 4, pt: 2.5, borderTop: '1px solid #e8eeea', justifyContent: 'flex-end' }}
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
    );
}

export default ProfileSaveButton;
