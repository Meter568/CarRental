import { Box, Paper, TextField, Typography } from '@mui/material';

function CarsAdminFilter({
    brand,
    model,
    type,
    engine,
    transmission,
    handleBrandChange,
    handleModelChange,
    handleTypeChange,
    handleEngineChange,
    handleTransmissionChange,
}) {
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
                    label="Brand"
                    variant="outlined"
                    size="small"
                    fullWidth
                    value={brand}
                    onChange={handleBrandChange}
                />
                <TextField
                    label="Model"
                    variant="outlined"
                    size="small"
                    fullWidth
                    value={model}
                    onChange={handleModelChange}
                />
                <TextField
                    label="Type"
                    variant="outlined"
                    size="small"
                    fullWidth
                    value={type}
                    onChange={handleTypeChange}
                />
                <TextField
                    label="Engine"
                    variant="outlined"
                    size="small"
                    fullWidth
                    value={engine}
                    onChange={handleEngineChange}
                />
                <TextField
                    label="Transmission"
                    variant="outlined"
                    size="small"
                    fullWidth
                    value={transmission}
                    onChange={handleTransmissionChange}
                />
            </Box>
        </Paper>
    );
}

export default CarsAdminFilter;
