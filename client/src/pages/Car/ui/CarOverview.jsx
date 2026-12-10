import { Box, Stack, Typography } from '@mui/material';
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined';

import { CustomEngineIcon, CustomTransmissionIcon, CustomTypeIcon } from '../../../shared/ui/icons';
import { baseUrlStatic } from '../../../shared/config';

function CarOverview({ car }) {
    const cards = [
        { id: 1, title: `${car.seats} Seats`, icon: <PeopleOutlinedIcon sx={{ width: 30, height: 30 }} /> },
        { id: 2, title: `${car.engine}`, icon: <CustomEngineIcon sx={{ width: 30, height: 30 }} /> },
        { id: 3, title: `${car.type}`, icon: <CustomTypeIcon sx={{ width: 30, height: 30 }} /> },
        { id: 4, title: `${car.transmission}`, icon: <CustomTransmissionIcon sx={{ width: 30, height: 30 }} /> },
    ];

    return (
        <Box sx={{ flex: '1 1 0', minWidth: 0 }}>
            <Box
                component="img"
                src={`${baseUrlStatic}/cars/${car.image}`}
                sx={{
                    display: 'block',
                    width: '100%',
                    aspectRatio: '16 / 9',
                    objectFit: 'cover',
                    borderRadius: 4,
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
                            transition: 'transform 180ms ease, box-shadow 180ms ease',
                            '&:hover': {
                                transform: 'translateY(-3px)',
                                boxShadow: '0 4px 10px rgba(0, 0, 0, 0.14)',
                            },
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
    );
}

export default CarOverview;
