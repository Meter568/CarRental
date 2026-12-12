import { Grid, Skeleton } from '@mui/material';

const RENTAL_SKELETON_KEYS = ['one', 'two', 'three', 'four', 'five'];

function BookingsSkeletonLoading() {
    return (
        <Grid
            container
            spacing={2}
        >
            {RENTAL_SKELETON_KEYS.map((skeletonKey) => (
                <Grid
                    size={{ xs: 12, sm: 6, md: 4 }}
                    key={`rental-skeleton-${skeletonKey}`}
                >
                    <Skeleton
                        variant="rectangular"
                        width="100%"
                        height={140}
                    />
                </Grid>
            ))}
        </Grid>
    );
}

export default BookingsSkeletonLoading;
