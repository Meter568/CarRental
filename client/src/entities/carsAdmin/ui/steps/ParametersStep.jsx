import { Box, FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material';

export function ParametersStep({
    engines,
    isLoadingEngines,
    transmissions,
    isLoadingTransmissions,
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
}) {
    return (
        <Box
            sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
                gap: 2,
                alignItems: 'start',
            }}
        >
            <FormControl
                fullWidth
                error={Boolean(touched.engineId && errors.engineId)}
                disabled={isLoadingEngines || engines.length === 0}
            >
                <InputLabel id="car-engine-label">Engine</InputLabel>
                <Select
                    labelId="car-engine-label"
                    id="car-engine"
                    name="engineId"
                    label="Engine"
                    value={values.engineId ?? ''}
                    onChange={handleChange}
                    onBlur={handleBlur}
                >
                    {engines.map((engine) => (
                        <MenuItem
                            key={engine.id}
                            value={engine.id}
                        >
                            {engine.title}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
            <FormControl
                fullWidth
                error={Boolean(touched.transmissionId && errors.transmissionId)}
                disabled={isLoadingTransmissions || transmissions.length === 0}
            >
                <InputLabel id="car-transmission-label">Transmission</InputLabel>
                <Select
                    labelId="car-transmission-label"
                    id="car-transmission"
                    name="transmissionId"
                    label="Transmission"
                    value={values.transmissionId ?? ''}
                    onChange={handleChange}
                    onBlur={handleBlur}
                >
                    {transmissions.map((transmission) => (
                        <MenuItem
                            key={transmission.id}
                            value={transmission.id}
                        >
                            {transmission.title}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
            <TextField
                fullWidth
                type="number"
                label="Seats"
                name="seats"
                value={values.seats}
                onChange={handleChange}
                onBlur={handleBlur}
                error={Boolean(touched.seats && errors.seats)}
                helperText={touched.seats && errors.seats ? errors.seats : ' '}
                inputProps={{ min: 1, max: 99, step: 1 }}
            />
            <TextField
                fullWidth
                label="VIN"
                name="vin"
                value={values.vin}
                onChange={handleChange}
                onBlur={handleBlur}
                error={Boolean(touched.vin && errors.vin)}
                helperText={touched.vin && errors.vin ? errors.vin : ' '}
            />
            <TextField
                fullWidth
                label="License plate"
                name="licensePlate"
                value={values.licensePlate}
                onChange={handleChange}
                onBlur={handleBlur}
                error={Boolean(touched.licensePlate && errors.licensePlate)}
                helperText={touched.licensePlate && errors.licensePlate ? errors.licensePlate : ' '}
            />
            <TextField
                fullWidth
                type="number"
                label="Price per day"
                name="pricePerDay"
                value={values.pricePerDay}
                onChange={handleChange}
                onBlur={handleBlur}
                error={Boolean(touched.pricePerDay && errors.pricePerDay)}
                helperText={touched.pricePerDay && errors.pricePerDay ? errors.pricePerDay : ' '}
                inputProps={{ min: 0.01, step: 0.01 }}
            />
            <TextField
                fullWidth
                multiline
                minRows={4}
                label="Description"
                name="description"
                value={values.description}
                onChange={handleChange}
                onBlur={handleBlur}
                error={Boolean(touched.description && errors.description)}
                helperText={touched.description && errors.description ? errors.description : ' '}
                sx={{ gridColumn: { xs: 'auto', sm: '1 / -1' } }}
            />
        </Box>
    );
}
