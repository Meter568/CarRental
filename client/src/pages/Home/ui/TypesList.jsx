import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Skeleton, Typography } from '@mui/material';

import { baseUrlStatic } from '../../../shared/config';
import { getTypesThunk } from '../../../entities/types';

function TypesList() {
    const dispatch = useDispatch();
    const { types, isFetching, error } = useSelector((state) => state.typesData);

    useEffect(() => {
        dispatch(getTypesThunk());
    }, [dispatch]);
    return (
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
    );
}

export default TypesList;
