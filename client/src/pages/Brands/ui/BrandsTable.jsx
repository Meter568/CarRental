import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';

import { DeleteBrandButton } from '../../../features/delete-brand';

function BrandsTable({ brands, handleOpenEditForm, handleUpdated }) {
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
                aria-label="Brands"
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
                <TableBody sx={{ '& .MuiTableCell-root': { textAlign: 'center' } }}>
                    {brands.map((brand) => (
                        <TableRow
                            key={brand.id}
                            hover
                            sx={{ cursor: 'pointer' }}
                            onClick={() => handleOpenEditForm(brand)}
                        >
                            <TableCell>{brand.id}</TableCell>
                            <TableCell>{brand.title}</TableCell>
                            <TableCell>{brand.country}</TableCell>
                            <TableCell>{brand.createdAt}</TableCell>
                            <TableCell>{brand.updatedAt}</TableCell>
                            <TableCell
                                align="right"
                                sx={{ whiteSpace: 'nowrap' }}
                            >
                                <DeleteBrandButton
                                    brand={brand}
                                    onUpdated={handleUpdated}
                                />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
}

export default BrandsTable;
