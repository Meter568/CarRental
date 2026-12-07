import { Box, Skeleton } from '@mui/material';

function SkeletonLoading() {
    return (
        <Box
            sx={{
                overflow: 'hidden',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 3,
                backgroundColor: 'background.paper',
            }}
        >
            <Skeleton
                variant="rectangular"
                animation="wave"
                height={200}
            />
            <Box sx={{ p: 2 }}>
                <Skeleton
                    variant="text"
                    animation="wave"
                    sx={{ fontSize: 28 }}
                />
                <Skeleton
                    variant="text"
                    animation="wave"
                    width="55%"
                />
                <Skeleton
                    variant="text"
                    animation="wave"
                    width="75%"
                    sx={{ mt: 1 }}
                />
            </Box>
        </Box>
    );
}

export default SkeletonLoading;
