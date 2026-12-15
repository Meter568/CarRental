import { Paper, Skeleton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';

function SkeletonCarsTableLoading({ count }) {
    return (
        <TableContainer
            component={Paper}
            variant="outlined"
            sx={{
                width: '100%',
                maxWidth: '100%',
                overflowX: 'auto',
                borderRadius: 1,
            }}
        >
            <Table
                sx={{ minWidth: 720 }}
                aria-label="Loading cars"
            >
                <TableHead>
                    <TableRow
                        sx={{
                            bgcolor: '#f3f5f7',
                            '& .MuiTableCell-root': { textAlign: 'center', fontWeight: 700 },
                        }}
                    >
                        <TableCell>Available</TableCell>
                        <TableCell>Image</TableCell>
                        <TableCell>Brand</TableCell>
                        <TableCell>Model</TableCell>
                        <TableCell>Color</TableCell>
                        <TableCell>Type</TableCell>
                        <TableCell>Engine</TableCell>
                        <TableCell>Transmission</TableCell>
                        <TableCell>Created At</TableCell>
                        <TableCell>Updated At</TableCell>
                        <TableCell align="right">Delete</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {[...Array(count)].map((_, rowIndex) => (
                        <TableRow key={`car-skeleton-row-${rowIndex}`}>
                            <TableCell>
                                <Skeleton
                                    variant="text"
                                    width={40}
                                    sx={{ mx: 'auto' }}
                                />
                            </TableCell>
                            <TableCell>
                                <Skeleton
                                    variant="rounded"
                                    width={96}
                                    height={56}
                                    sx={{ mx: 'auto' }}
                                />
                            </TableCell>
                            {[...Array(8)].map((__, cellIndex) => (
                                <TableCell key={`car-skeleton-text-${rowIndex}-${cellIndex}`}>
                                    <Skeleton
                                        variant="text"
                                        width="80%"
                                        sx={{ mx: 'auto' }}
                                    />
                                </TableCell>
                            ))}
                            <TableCell align="right">
                                <Skeleton
                                    variant="rounded"
                                    width={36}
                                    height={36}
                                    sx={{ ml: 'auto' }}
                                />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
}

export default SkeletonCarsTableLoading;
