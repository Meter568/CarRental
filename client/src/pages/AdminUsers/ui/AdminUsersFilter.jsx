import { Box, Paper, TextField, Typography } from '@mui/material';

function AdminUsersFilter({ fullName, email, handleFullNameChange, handleEmailChange }) {
    return (
        <Paper
            variant="outlined"
            sx={{
                p: 2,
                width: { xs: '100%', lg: 240 },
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
                    label="Full name"
                    variant="outlined"
                    size="small"
                    fullWidth
                    value={fullName}
                    onChange={handleFullNameChange}
                />
                <TextField
                    label="Email"
                    variant="outlined"
                    size="small"
                    fullWidth
                    value={email}
                    onChange={handleEmailChange}
                />
            </Box>
        </Paper>
    );
}

export default AdminUsersFilter;
