import { Box, Button, Link, Stack, Typography } from '@mui/material';
import KeyboardBackspaceOutlinedIcon from '@mui/icons-material/KeyboardBackspaceOutlined';
import LoginOutlinedIcon from '@mui/icons-material/LoginOutlined';
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { baseUrlStatic } from '../../../shared/config';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { getCarByIdThunk } from '../../../entities/cars';
import { CustomEngineIcon, CustomTransmissionIcon, CustomTypeIcon } from '../../../shared/ui/icons';
import { RentalCarForm } from '../../../features/rental-car';

function CarPage() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { car, isFetchingCar, errorCar } = useSelector((state) => state.carsData);
    const { isAuthenticated } = useSelector((state) => state.userData);

    useEffect(() => {
        dispatch(getCarByIdThunk(id));
    }, [dispatch]);

    const cards = [
        { id: 1, title: `${car.seats} Seats`, icon: <PeopleOutlinedIcon sx={{ width: 30, height: 30 }} /> },
        { id: 2, title: `${car.engine}`, icon: <CustomEngineIcon sx={{ width: 30, height: 30 }} /> },
        { id: 3, title: `${car.type}`, icon: <CustomTypeIcon sx={{ width: 30, height: 30 }} /> },
        { id: 4, title: `${car.transmission}`, icon: <CustomTransmissionIcon sx={{ width: 30, height: 30 }} /> },
    ];

    if (isFetchingCar) {
        return <span>Loading</span>;
    }

    if (errorCar) {
        return <span>{errorCar}</span>;
    }

    return (
        <Box
            sx={{
                width: '100%',
                maxWidth: 1200,
                mx: 'auto',
                mt: { xs: '76px', sm: '90px' },
                py: { xs: 4, md: 7 },
            }}
        >
            <Link
                component={RouterLink}
                to="/cars"
                underline="hover"
                color="primary"
                sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}
            >
                <KeyboardBackspaceOutlinedIcon />
                Back to all cars
            </Link>
            <Stack
                direction={{ xs: 'column', md: 'row' }}
                spacing={{ xs: 3, md: 6 }}
            >
                <Box sx={{ flex: '1 1 0', minWidth: 0 }}>
                    <Box
                        component="img"
                        src={`${baseUrlStatic}/cars/${car.image}`}
                        sx={{
                            display: 'block',
                            width: '100%',
                            aspectRatio: '16 / 9',
                            objectFit: 'cover',
                        }}
                    />
                    <Box sx={{ my: 2 }}>
                        <Typography
                            variant="h4"
                            component="h4"
                            sx={{ fontWeight: 700 }}
                        >
                            {car.brand} {car.model}
                        </Typography>
                        <Typography
                            variant="body1"
                            color="text.secondary"
                        >
                            {car.type} · {car.year}
                        </Typography>
                    </Box>
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: {
                                xs: 'repeat(2, minmax(0, 1fr))',
                                sm: 'repeat(4, minmax(0, 1fr))',
                            },
                            gap: 2,
                            borderTop: '2px solid',
                            borderColor: 'divider',
                            pt: 2,
                            mt: 2,
                        }}
                    >
                        {cards.map((c) => (
                            <Box
                                key={c.id}
                                sx={{
                                    flex: 1,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    textAlign: 'center',
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    borderRadius: 1,
                                    py: 2,
                                }}
                            >
                                {c.icon}
                                <Typography variant="body2">{c.title}</Typography>
                            </Box>
                        ))}
                    </Box>
                    <Stack
                        direction="column"
                        spacing={1}
                        sx={{ my: 2 }}
                    >
                        <Typography
                            variant="h6"
                            component="h6"
                            sx={{ fontWeight: 700 }}
                        >
                            Description
                        </Typography>
                        <Typography
                            component="p"
                            variant="body1"
                            color="text.secondary"
                        >
                            {car.description}
                        </Typography>
                    </Stack>
                </Box>
                {isAuthenticated ? (
                    <RentalCarForm car={car} />
                ) : (
                    <Box
                        sx={{
                            width: { xs: '100%', md: 300 },
                            flexShrink: 0,
                            alignSelf: { xs: 'stretch', md: 'flex-start' },
                            mt: { md: 1 },
                            p: 3,
                            border: '1px solid',
                            borderColor: 'divider',
                            borderRadius: 1,
                            bgcolor: '#f5f7fa',
                        }}
                    >
                        <Typography
                            variant="overline"
                            color="success.dark"
                        >
                            Ready to book?
                        </Typography>
                        <Typography
                            variant="h6"
                            component="h2"
                            sx={{ mt: 0.5, mb: 1 }}
                        >
                            Rent this car
                        </Typography>
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mb: 2.5 }}
                        >
                            Sign in to continue with your rental.
                        </Typography>
                        <Button
                            component={RouterLink}
                            to="/signin"
                            variant="contained"
                            endIcon={<LoginOutlinedIcon />}
                            fullWidth
                            sx={{
                                bgcolor: '#35ad55',
                                color: '#081627',
                                fontWeight: 700,
                                '&:hover': { bgcolor: '#2d984a' },
                            }}
                        >
                            Sign in
                        </Button>
                    </Box>
                )}
            </Stack>
        </Box>
    );
}

export default CarPage;
