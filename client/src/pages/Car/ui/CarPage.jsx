import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { Alert, Box, Button, Link, Stack } from '@mui/material';
import KeyboardBackspaceOutlinedIcon from '@mui/icons-material/KeyboardBackspaceOutlined';

import { getCarByIdThunk } from '../../../entities/cars';
import { RentalCarForm } from '../../../features/rental-car';
import SkeletonLoading from './SkeletonLoading';
import PleaseSignIn from './PleaseSignIn';
import Rentaled from './Rentaled';
import CarOverview from './CarOverview';
import NotAvailable from './NotAvailable';

function CarPage() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { car, isFetchingCar, errorCar } = useSelector((state) => state.carsData);
    const { isAuthenticated } = useSelector((state) => state.userData);

    useEffect(() => {
        dispatch(getCarByIdThunk(id));
    }, [dispatch, id]);

    if (isFetchingCar) {
        return <SkeletonLoading />;
    }

    if (errorCar) {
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
                <Alert
                    severity="error"
                    action={
                        <Button
                            color="inherit"
                            size="small"
                            onClick={() => dispatch(getCarByIdThunk(id))}
                        >
                            Retry
                        </Button>
                    }
                >
                    {errorCar || 'Failed to load car.'}
                </Alert>
            </Box>
        );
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
                <CarOverview car={car} />
                {!isAuthenticated ? (
                    <PleaseSignIn />
                ) : !car.isAvailable ? (
                    <NotAvailable />
                ) : car.rentedUntil ? (
                    <Rentaled rentedUntil={car.rentedUntil} />
                ) : (
                    <RentalCarForm car={car} />
                )}
            </Stack>
        </Box>
    );
}

export default CarPage;
