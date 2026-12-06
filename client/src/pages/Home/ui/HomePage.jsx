import { Box, Button, Skeleton, Typography } from '@mui/material';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getTypesThunk } from '../../../entities/types/model/typeSlice';
import { FeaturedCarsList } from '../../../widgets/CarsList';
import { baseUrlStatic } from '../../../shared/config';

export function HomePage() {
    const dispatch = useDispatch();
    const { types, isFetching: isFetchingTypes, error: errorType } = useSelector((state) => state.typesData);

    useEffect(() => {
        dispatch(getTypesThunk());
    }, []);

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
            <Box sx={{ mt: '20px', mb: '60px' }}>
                <Typography
                    variant="h3"
                    component="h3"
                    align="start"
                    sx={{ width: '100%', borderBottom: 3, pb: 1 }}
                >
                    Our Categorise
                </Typography>
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: {
                            xs: '1fr',
                            sm: 'repeat(2, minmax(0, 1fr))',
                            md: 'repeat(3, minmax(0, 1fr))',
                            lg: 'repeat(4, minmax(0, 1fr))',
                            xl: 'repeat(5, minmax(0, 1fr))',
                        },
                        gap: 2,
                        mt: 3,
                    }}
                >
                    {isFetchingTypes ? (
                        Array.from({ length: 5 }, (_, index) => (
                            <Box
                                key={index}
                                sx={{
                                    border: 2,
                                    borderColor: 'primary.main',
                                    borderRadius: '16px',
                                    p: '15px',
                                }}
                            >
                                <Skeleton
                                    variant="text"
                                    animation="wave"
                                    sx={{ fontSize: '30px' }}
                                />
                                <Skeleton
                                    variant="rectangular"
                                    animation="wave"
                                    height={200}
                                    sx={{ mt: 1 }}
                                />
                            </Box>
                        ))
                    ) : errorType ? (
                        <Typography
                            color="error"
                            role="alert"
                        >
                            {errorType.message || 'Failed to load categories.'}
                        </Typography>
                    ) : (
                        types.map((t) => (
                            <Box
                                key={t.id}
                                sx={{
                                    border: 2,
                                    borderColor: 'primary.main',
                                    borderRadius: '16px',
                                    p: '15px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    transition: 'transform 180ms ease, box-shadow 180ms ease',
                                    '&:hover': {
                                        transform: 'translateY(-6px)',
                                        boxShadow: '0 8px 20px rgba(0, 0, 0, 0.14)',
                                    },
                                    cursor: 'pointer',
                                }}
                            >
                                <Typography
                                    variant="p"
                                    component="p"
                                    sx={{ fontSize: '30px' }}
                                >
                                    {t.title}
                                </Typography>
                                <Box
                                    component="img"
                                    src={`${baseUrlStatic}/types/${t.image}`}
                                    alt={t.title}
                                    sx={{
                                        width: '100%',
                                        height: '200px',
                                        mt: 1,
                                        objectFit: 'contain',
                                    }}
                                />
                            </Box>
                        ))
                    )}
                </Box>
            </Box>
            <Box sx={{ mt: '20px' }}>
                <Typography
                    variant="h3"
                    align="start"
                    sx={{ width: '100%', borderBottom: 3, pb: 1 }}
                >
                    Featured Vehicles
                </Typography>
                <FeaturedCarsList />
            </Box>
        </Box>
    );
}
