import { Skeleton, TableBody, TableCell, TableRow } from '@mui/material';

function TableSkeleton({ count, columnCount }) {
    return (
        <TableBody>
            {[...Array(count)].map((_, rowIndex) => (
                <TableRow key={`skeleton-row-${rowIndex}`}>
                    {[...Array(columnCount)].map((_, cellIndex) => (
                        <TableCell key={`skeleton-cell-${cellIndex}`}>
                            <Skeleton
                                variant={
                                    cellIndex === 0 || cellIndex === 2
                                        ? 'circular'
                                        : cellIndex === columnCount - 1
                                          ? 'rounded'
                                          : 'text'
                                }
                                width={
                                    cellIndex === 0
                                        ? 24
                                        : cellIndex === 2
                                          ? 64
                                          : cellIndex === columnCount - 1
                                            ? 88
                                            : '80%'
                                }
                                height={cellIndex === 2 ? 64 : cellIndex === columnCount - 1 ? 32 : 24}
                            />
                        </TableCell>
                    ))}
                </TableRow>
            ))}
        </TableBody>
    );
}

export default TableSkeleton;
