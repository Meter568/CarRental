import { NavLink } from 'react-router-dom';
import { Box, Skeleton, Typography } from '@mui/material';
import DirectionsCarFilledOutlinedIcon from '@mui/icons-material/DirectionsCarFilledOutlined';
import BallotOutlinedIcon from '@mui/icons-material/BallotOutlined';
import PendingActionsOutlinedIcon from '@mui/icons-material/PendingActionsOutlined';
import TaskAltOutlinedIcon from '@mui/icons-material/TaskAltOutlined';
import ArrowForwardOutlinedIcon from '@mui/icons-material/ArrowForwardOutlined';

function MetricsDashboard({ counts, isLoading }) {
    const metrics = [
        {
            label: 'Total cars',
            value: counts.cars,
            icon: <DirectionsCarFilledOutlinedIcon />,
            color: '#133958',
            background: '#edf3f7',
            to: '/admin-panel/cars',
        },
        {
            label: 'Total rentals',
            value: counts.rentals,
            icon: <BallotOutlinedIcon />,
            color: '#2563a3',
            background: '#edf5fc',
            to: '/admin-panel/bookings',
        },
        {
            label: 'Pending',
            value: counts.pending,
            icon: <PendingActionsOutlinedIcon />,
            color: '#a05a16',
            background: '#fff6e8',
            to: '/admin-panel/bookings',
        },
        {
            label: 'Confirmed',
            value: counts.confirmed,
            icon: <TaskAltOutlinedIcon />,
            color: '#26734d',
            background: '#edf8f2',
            to: '/admin-panel/bookings',
        },
    ];

    return (
        <Box
            sx={{
                display: 'grid',
                gridTemplateColumns: {
                    xs: '1fr',
                    sm: 'repeat(2, minmax(0, 1fr))',
                    xl: 'repeat(4, minmax(0, 1fr))',
                },
                gap: 2,
                mb: 3,
            }}
        >
            {metrics.map((metric) => (
                <Box
                    component={NavLink}
                    to={metric.to}
                    key={metric.label}
                    sx={{
                        minHeight: 150,
                        p: 2.5,
                        border: '1px solid',
                        borderColor: 'divider',
                        borderRadius: 2,
                        color: 'inherit',
                        textDecoration: 'none',
                        bgcolor: 'background.paper',
                        transition: 'transform 160ms ease, boxShadow 160ms ease',
                        '&:hover': {
                            transform: 'translateY(-2px)',
                            boxShadow: '0 10px 24px rgba(8,22,39,.08)',
                        },
                    }}
                >
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Box
                            sx={{
                                width: 44,
                                height: 44,
                                display: 'grid',
                                placeItems: 'center',
                                borderRadius: 2,
                                color: metric.color,
                                bgcolor: metric.background,
                            }}
                        >
                            {metric.icon}
                        </Box>
                        <ArrowForwardOutlinedIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                    </Box>
                    {isLoading ? (
                        <Skeleton
                            width={70}
                            height={48}
                            sx={{ mt: 1 }}
                        />
                    ) : (
                        <Typography
                            variant="h4"
                            sx={{ mt: 1, fontWeight: 800, lineHeight: 1 }}
                        >
                            {metric.value}
                        </Typography>
                    )}
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 1, fontWeight: 600 }}
                    >
                        {metric.label}
                    </Typography>
                </Box>
            ))}
        </Box>
    );
}

export default MetricsDashboard;
