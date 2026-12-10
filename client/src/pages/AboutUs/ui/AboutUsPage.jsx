import { Box, Stack, Typography } from '@mui/material';

function AboutUsPage() {
    return (
        <Box
            sx={{
                width: '100%',
                maxWidth: 900,
                mx: 'auto',
                mt: { xs: '76px', sm: '90px' },
                py: { xs: 4, md: 7 },
                mb: { xs: '50px', sm: '0px' },
            }}
        >
            <Stack
                spacing={2}
                sx={{ textAlign: 'center' }}
            >
                <Typography
                    component="h3"
                    variant="h3"
                    sx={{ fontWeight: 700 }}
                >
                    About Us
                </Typography>
                <Typography
                    component="p"
                    variant="body1"
                    color="text.secondary"
                >
                    We help make every journey easier with a range of cars for everyday trips, work, and holidays.
                    Browse available vehicles and find the one that fits your plans.
                </Typography>
                <Typography
                    component="p"
                    variant="body1"
                    color="text.secondary"
                >
                    Our goal is to make renting a car clear and convenient, so you can spend less time planning and more
                    time enjoying the road.
                </Typography>
            </Stack>
        </Box>
    );
}

export default AboutUsPage;
