import { Box, Paper, TextField, Typography } from '@mui/material';

function BrandsFilter({ title, country, handleTitleChange, handleCountryChange }) {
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
                    label="Title"
                    variant="outlined"
                    size="small"
                    fullWidth
                    value={title}
                    onChange={handleTitleChange}
                />
                <TextField
                    label="Country"
                    variant="outlined"
                    size="small"
                    fullWidth
                    value={country}
                    onChange={handleCountryChange}
                />
            </Box>
        </Paper>
    );
}

export default BrandsFilter;
