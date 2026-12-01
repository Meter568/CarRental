import { Paper, Typography } from '@mui/material';

function NotFound({ heading, text }) {
    return (
        <Paper
            variant="outlined"
            sx={{
                flex: 1,
                minHeight: 280,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                textAlign: 'center',
                px: 3,
                py: 6,
                borderRadius: 1,
                bgcolor: '#fafbfc',
            }}
        >
            <Typography
                variant="h6"
                sx={{ fontWeight: 600, mb: 0.5 }}
            >
                {heading}
            </Typography>
            <Typography
                variant="body2"
                color="text.secondary"
            >
                {text}
            </Typography>
        </Paper>
    );
}

export default NotFound;
