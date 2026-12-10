import { Box, FormControl, InputLabel, MenuItem, Select, Stack, TextField, Typography } from '@mui/material';

function PersonalDetailsFields({ values, touched, errors, handleChange, handleBlur }) {
    return (
        <Stack spacing={2.5}>
            <Box>
                <Typography
                    variant="h6"
                    sx={{ color: '#081627', fontWeight: 700 }}
                >
                    Personal details
                </Typography>
                <Typography
                    variant="body2"
                    sx={{ color: '#6b7771', mt: 0.5 }}
                >
                    Keep your contact information up to date.
                </Typography>
            </Box>
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
                    gap: 2,
                }}
            >
                <Box>
                    <TextField
                        fullWidth
                        label="Full name"
                        name="fullName"
                        value={values.fullName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={Boolean(touched.fullName && errors.fullName)}
                        helperText={touched.fullName && errors.fullName ? errors.fullName : ' '}
                    />
                </Box>
                <Box>
                    <TextField
                        fullWidth
                        label="Email address"
                        type="email"
                        name="email"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={Boolean(touched.email && errors.email)}
                        helperText={touched.email && errors.email ? errors.email : ' '}
                    />
                </Box>
                <Box>
                    <TextField
                        fullWidth
                        label="Phone"
                        type="phone"
                        name="phone"
                        value={values.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={Boolean(touched.phone && errors.phone)}
                        helperText={touched.phone && errors.phone ? errors.phone : ' '}
                    />
                </Box>
                <Box>
                    <TextField
                        fullWidth
                        label="Age"
                        type="number"
                        name="age"
                        value={values.age}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={Boolean(touched.age && errors.age)}
                        helperText={touched.age && errors.age ? errors.age : ' '}
                        slotProps={{ htmlInput: { min: 0 } }}
                    />
                </Box>
                <Box>
                    <FormControl fullWidth>
                        <InputLabel id="profile-sex-label">Sex</InputLabel>
                        <Select
                            labelId="profile-sex-label"
                            value={values.sex}
                            label="Sex"
                            name="sex"
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={Boolean(touched.sex && errors.sex)}
                        >
                            <MenuItem value="male">Male</MenuItem>
                            <MenuItem value="female">Female</MenuItem>
                            <MenuItem value="other">Other</MenuItem>
                        </Select>
                    </FormControl>
                </Box>
            </Box>
        </Stack>
    );
}

export default PersonalDetailsFields;
