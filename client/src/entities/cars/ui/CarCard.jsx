import { Box, Typography } from '@mui/material';
import GroupIcon from '@mui/icons-material/Group';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import LocalGasStationIcon from '@mui/icons-material/LocalGasStation';

function CarCard({ car }) {
    return (
        <Box
            key={car.id}
            sx={{
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 3,
                backgroundColor: 'background.paper',
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.06)',
                cursor: 'pointer',
            }}
        >
            <Box
                sx={{
                    position: 'relative',
                    height: 200,
                    overflow: 'hidden',
                    backgroundColor: '#f3f4f1',
                }}
            >
                <Box
                    component="img"
                    src={`http://localhost:5000/images/cars/${car.image}`}
                    alt={`${car.brand} ${car.model}`}
                    sx={{
                        width: '100%',
                        height: '100%',
                    }}
                />
                <Box
                    sx={{
                        position: 'absolute',
                        top: 12,
                        left: 12,
                        px: 1.25,
                        py: 0.5,
                        borderRadius: 1,
                        color: 'common.white',
                        backgroundColor: car.isAvailable ? 'success.dark' : 'text.secondary',
                        fontSize: 13,
                        fontWeight: 600,
                    }}
                >
                    {car.isAvailable ? 'Available' : 'Unavailable'}
                </Box>
                <Box
                    sx={{
                        position: 'absolute',
                        right: 12,
                        bottom: 12,
                        px: 1.5,
                        py: 1,
                        borderRadius: 1,
                        color: 'common.white',
                        backgroundColor: 'rgba(20, 24, 22, 0.88)',
                    }}
                >
                    <Typography
                        component="span"
                        sx={{ fontSize: 18, fontWeight: 700 }}
                    >
                        ${car.pricePerDay}
                    </Typography>
                    <Typography
                        component="span"
                        sx={{ ml: 0.5, fontSize: 12 }}
                    >
                        / day
                    </Typography>
                </Box>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25, p: 2 }}>
                <Box>
                    <Typography
                        component="h3"
                        sx={{ fontSize: 20, fontWeight: 700 }}
                    >
                        {`${car.brand} ${car.model}`}
                    </Typography>
                    <Typography
                        color="text.secondary"
                        sx={{ fontSize: 14 }}
                    >
                        {`${car.type} · ${car.year}`}
                    </Typography>
                </Box>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, color: 'text.secondary' }}>
                    <Typography
                        component="span"
                        sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 0.5,
                            fontSize: 14,
                        }}
                    >
                        <GroupIcon fontSize="small" /> {car.seats} seats
                    </Typography>
                    <Typography
                        component="span"
                        sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 0.5,
                            fontSize: 14,
                        }}
                    >
                        <DirectionsCarIcon fontSize="small" /> {car.transmission}
                    </Typography>
                    <Typography
                        component="span"
                        sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 0.5,
                            fontSize: 14,
                        }}
                    >
                        <LocalGasStationIcon fontSize="small" /> {car.engine}
                    </Typography>
                </Box>
                <Box sx={{ pt: 1.25, borderTop: '1px solid', borderColor: 'divider' }}>
                    <Typography sx={{ fontSize: 12, color: 'text.secondary', overflowWrap: 'anywhere' }}>
                        VIN: {car.vin}
                    </Typography>
                    <Typography sx={{ fontSize: 12, color: 'text.secondary' }}>
                        License plate: {car.licensePlate}
                    </Typography>
                </Box>
            </Box>
        </Box>
    );
}

export default CarCard;
