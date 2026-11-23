import { Box, Skeleton, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { getFeaturedCarsThunk } from '../../../entities/cars/model/carSlice';
import { useEffect } from 'react';
import { CarCard } from '../../../entities/cars';

function CarsList() {
    const dispatch = useDispatch();
    const { cars, isFetching, error } = useSelector((state) => state.carsData);

    useEffect(() => {
        dispatch(getFeaturedCarsThunk());
    }, []);

    return (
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
            {isFetching ? (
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
            ) : error ? (
                <Typography
                    color="error"
                    role="alert"
                >
                    {error.message || 'Failed to load vehicles.'}
                </Typography>
            ) : (
                cars.map((c) => (
                    <CarCard
                        key={c.id}
                        car={c}
                    />
                ))
            )}
        </Box>
    );
}

export default CarsList;
