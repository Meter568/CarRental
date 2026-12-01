import { Skeleton, TableBody, TableCell, TableRow } from '@mui/material';

function TableSkeleton({ count }) {
    return (
        <TableBody>
            {[...Array(count).keys()].map((rowIndex) => (
                <TableRow key={`skeleton-row-${rowIndex}`}>
                    {[...Array(10).keys()].map((cellIndex) => (
                        <TableCell key={`skeleton-cell-${cellIndex}`}>
                            <Skeleton
                                variant={
                                    cellIndex === 0 || cellIndex === 2
                                        ? 'circular'
                                        : cellIndex === 8
                                          ? 'rounded'
                                          : 'text'
                                }
                                width={cellIndex === 0 ? 24 : cellIndex === 2 ? 64 : cellIndex === 8 ? 88 : '80%'}
                                height={cellIndex === 2 ? 64 : cellIndex === 8 ? 32 : 24}
                            />
                        </TableCell>
                    ))}
                </TableRow>
            ))}
        </TableBody>
    );
}

export default TableSkeleton;
