import { Box, Button, Typography } from '@mui/material';
import FeaturedCarsList from './FeaturedCarsList';
import TypesList from './TypesList';

export function HomePage() {
    return (
        <Box sx={{ marginBottom: '60px' }}>
            <Box
                sx={{
                    minHeight: '1000px',
                    width: '100%',
                    pt: { xs: '56px', sm: '64px' },
                    boxSizing: 'border-box',
                    backgroundImage:
                        'linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)), url("/images/background.png")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '15px',
                        width: '100%',
                        maxWidth: 1000,
                        px: 2,
                        color: 'white',
                        boxSizing: 'border-box',
                    }}
                >
                    <Typography
                        variant="h3"
                        component="h3"
                        align="center"
                        sx={{ fontSize: '42px' }}
                    >
                        Best Cars For The Best Journey
                    </Typography>
                    <Typography
                        variant="body1"
                        component="p"
                        color="white"
                        align="center"
                        sx={{ fontSize: '22px' }}
                    >
                        We provide the finest cars with top-tier service! As experts in car rentals, we ensure a
                        seamless experience. Enjoy your holidays with us - where comfort meets reliability! We make
                        every drive memorable and prioritize your safety on every journey.
                    </Typography>
                    <Button
                        variant="contained"
                        size="large"
                        sx={{ color: 'black', backgroundColor: 'white' }}
                    >
                        Learn More
                    </Button>
                </Box>
            </Box>
            <TypesList />
            <FeaturedCarsList />
        </Box>
    );
}
