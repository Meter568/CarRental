import { Box, Paper, TextField, Typography } from '@mui/material';

function BookingsFilter({ id, email, handleIdChange, handleEmailChange }) {
    return (
        <Paper
            variant="outlined"
            sx={{
                p: 2,
                width: { xs: '100%', md: 240 },
                flexShrink: 0,
                borderRadius: 1,
            }}
        >
            <Typography
                variant="subtitle1"
                sx={{ mb: 2, fontWeight: 700 }}
            >
                Filters
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField
                    label="Id"
                    variant="outlined"
                    size="small"
                    type="number"
                    fullWidth
                    value={id}
                    onChange={handleIdChange}
                />
                <TextField
                    label="User email"
                    variant="outlined"
                    size="small"
                    type="email"
                    fullWidth
                    value={email}
                    onChange={handleEmailChange}
                />
            </Box>
        </Paper>
    );
}

export default BookingsFilter;
