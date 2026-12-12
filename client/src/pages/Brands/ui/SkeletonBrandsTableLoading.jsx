import { Paper, Skeleton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';

function SkeletonBrandsTableLoading({ count }) {
    return (
        <TableContainer
            component={Paper}
            variant="outlined"
            sx={{
                width: '100%',
                maxWidth: '100%',
                overflowX: 'auto',
                WebkitOverflowScrolling: 'touch',
                borderRadius: 1,
            }}
        >
            <Table
                sx={{ minWidth: 720 }}
                aria-label="Loading brands"
            >
                <TableHead>
                    <TableRow
                        sx={{
                            bgcolor: '#f3f5f7',
                            '& .MuiTableCell-root': { textAlign: 'center', fontWeight: 700 },
                        }}
                    >
                        <TableCell>Id</TableCell>
                        <TableCell>Title</TableCell>
                        <TableCell>Country</TableCell>
                        <TableCell>Created At</TableCell>
                        <TableCell>Updated At</TableCell>
                        <TableCell align="right">Delete</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {[...Array(count)].map((_, rowIndex) => (
                        <TableRow key={`brand-skeleton-row-${rowIndex}`}>
                            <TableCell>
                                <Skeleton
                                    variant="text"
                                    width={40}
                                />
                            </TableCell>
                            <TableCell>
                                <Skeleton
                                    variant="text"
                                    width={40}
                                />
                            </TableCell>
                            <TableCell>
                                <Skeleton
                                    variant="text"
                                    width="70%"
                                    sx={{ mx: 'auto' }}
                                />
                            </TableCell>
                            <TableCell>
                                <Skeleton
                                    variant="text"
                                    width="80%"
                                    sx={{ mx: 'auto' }}
                                />
                            </TableCell>
                            <TableCell>
                                <Skeleton
                                    variant="text"
                                    width="80%"
                                    sx={{ mx: 'auto' }}
                                />
                            </TableCell>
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

export default SkeletonBrandsTableLoading;
