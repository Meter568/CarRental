import { Box, FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material';

export function GeneralStep({
    brands,
    isLoadingBrands,
    types,
    isLoadingTypes,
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
                error={Boolean(touched.brandId && errors.brandId)}
                disabled={isLoadingBrands || brands.length === 0}
            >
                <InputLabel id="car-brand-label">Brand</InputLabel>
                <Select
                    labelId="car-brand-label"
                    id="car-brand"
                    name="brandId"
                    label="Brand"
                    value={values.brandId}
                    onChange={handleChange}
                    onBlur={handleBlur}
                >
                    {brands.map((brand) => (
                        <MenuItem
                            key={brand.id}
                            value={brand.id}
                        >
                            {brand.title}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
            <TextField
                fullWidth
                label="Model"
                name="model"
                value={values.model}
                onChange={handleChange}
                onBlur={handleBlur}
                error={Boolean(touched.model && errors.model)}
                helperText={touched.model && errors.model ? errors.model : ' '}
            />
            <FormControl
                fullWidth
                error={Boolean(touched.typeId && errors.typeId)}
                disabled={isLoadingTypes || types.length === 0}
            >
                <InputLabel id="car-type-label">Type</InputLabel>
                <Select
                    labelId="car-type-label"
                    id="car-type"
                    name="typeId"
                    label="Type"
                    value={values.typeId}
                    onChange={handleChange}
                    onBlur={handleBlur}
                >
                    {types.map((type) => (
                        <MenuItem
                            key={type.id}
                            value={type.id}
                        >
                            {type.title}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
            <TextField
                fullWidth
                type="number"
                label="Year"
                name="year"
                value={values.year}
                onChange={handleChange}
                onBlur={handleBlur}
                error={Boolean(touched.year && errors.year)}
                helperText={touched.year && errors.year ? errors.year : ' '}
                inputProps={{ min: 1886, max: new Date().getFullYear() + 1, step: 1 }}
            />
            <TextField
                fullWidth
                label="Color"
                name="color"
                value={values.color}
                onChange={handleChange}
                onBlur={handleBlur}
                error={Boolean(touched.color && errors.color)}
                helperText={touched.color && errors.color ? errors.color : ' '}
            />
        </Box>
    );
}
