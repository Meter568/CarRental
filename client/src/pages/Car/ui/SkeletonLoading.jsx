import { Box, Skeleton, Stack } from '@mui/material';

function SkeletonLoading() {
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
            <Skeleton
                variant="text"
                animation="wave"
                width={160}
                sx={{ fontSize: 24, mb: 2 }}
            />
            <Stack
                direction={{ xs: 'column', md: 'row' }}
                spacing={{ xs: 3, md: 6 }}
            >
                <Box sx={{ flex: '1 1 0', minWidth: 0 }}>
                    <Skeleton
                        variant="rectangular"
                        animation="wave"
                        sx={{ width: '100%', aspectRatio: '16 / 9' }}
                    />
                    <Box sx={{ my: 2 }}>
                        <Skeleton
                            variant="text"
                            animation="wave"
                            sx={{ fontSize: 36 }}
                        />
                        <Skeleton
                            variant="text"
                            animation="wave"
                            width="35%"
                        />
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
                        {Array.from({ length: 4 }, (_, index) => (
                            <Box
                                key={index}
                                sx={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    borderRadius: 1,
                                    py: 2,
                                }}
                            >
                                <Skeleton
                                    variant="circular"
                                    animation="wave"
                                    width={30}
                                    height={30}
                                />
                                <Skeleton
                                    variant="text"
                                    animation="wave"
                                    width="60%"
                                />
                            </Box>
                        ))}
                    </Box>
                    <Box sx={{ my: 2 }}>
                        <Skeleton
                            variant="text"
                            animation="wave"
                            width={140}
                            sx={{ fontSize: 28 }}
                        />
                        <Skeleton
                            variant="text"
                            animation="wave"
                        />
                        <Skeleton
                            variant="text"
                            animation="wave"
                            width="80%"
                        />
                    </Box>
                </Box>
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
                    }}
                >
                    <Skeleton
                        variant="text"
                        animation="wave"
                        width="45%"
                    />
                    <Skeleton
                        variant="text"
                        animation="wave"
                        sx={{ fontSize: 28 }}
                    />
                    <Skeleton
                        variant="text"
                        animation="wave"
                        width="85%"
                        sx={{ mb: 2 }}
                    />
                    <Skeleton
                        variant="rounded"
                        animation="wave"
                        height={42}
                    />
                </Box>
            </Stack>
        </Box>
    );
}

export default SkeletonLoading;
