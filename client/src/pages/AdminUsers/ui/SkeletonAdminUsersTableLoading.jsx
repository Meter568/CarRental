import { Paper, Skeleton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';

function SkeletonAdminUsersTableLoading({ count }) {
    return (
        <TableContainer
            component={Paper}
            variant="outlined"
            sx={{ borderRadius: 1 }}
        >
            <Table
                sx={{ minWidth: 720 }}
                aria-label="Loading users"
            >
                <TableHead>
                    <TableRow sx={{ bgcolor: '#f3f5f7', '& .MuiTableCell-root': { textAlign: 'center' } }}>
                        {[
                            'Blocked',
                            'Name',
                            'Image',
                            'Email',
                            'Phone',
                            'Age',
                            'Sex',
                            'Created At',
                            'Updated At',
                            'Actions',
                        ].map((column) => (
                            <TableCell
                                key={column}
                                sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}
                            >
                                {column}
                            </TableCell>
                        ))}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {[...Array(count)].map((_, rowIndex) => (
                        <TableRow key={`skeleton-row-${rowIndex}`}>
                            {[...Array(9)].map((_, cellIndex) => (
                                <TableCell key={`skeleton-cell-${cellIndex}`}>
                                    <Skeleton
                                        variant={
                                            cellIndex === 0 || cellIndex === 2
                                                ? 'circular'
                                                : cellIndex === 9 - 1
                                                  ? 'rounded'
                                                  : 'text'
                                        }
                                        width={
                                            cellIndex === 0
                                                ? 24
                                                : cellIndex === 2
                                                  ? 64
                                                  : cellIndex === 9 - 1
                                                    ? 88
                                                    : '80%'
                                        }
                                        height={cellIndex === 2 ? 64 : cellIndex === 99 - 1 ? 32 : 24}
                                    />
                                </TableCell>
                            ))}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
}

export default SkeletonAdminUsersTableLoading;
