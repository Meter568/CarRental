import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';

import DeleteCountryButton from '../../../features/delete-country/ui/DeleteCountryButton';

function CountriesTable({ countries, setSelectedCountry, setIsOpenEditForm, handleUpdated }) {
    return (
        <TableContainer
            component={Paper}
            variant="outlined"
            sx={{ width: '100%', maxWidth: '100%', overflowX: 'auto', borderRadius: 1 }}
        >
            <Table
                sx={{ minWidth: 720 }}
                aria-label="Countries"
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
                        <TableCell>Created At</TableCell>
                        <TableCell>Updated At</TableCell>
                        <TableCell align="right">Delete</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody sx={{ '& .MuiTableCell-root': { textAlign: 'center' } }}>
                    {countries.map((country) => (
                        <TableRow
                            key={country.id}
                            hover
                            onClick={() => {
                                setSelectedCountry(country);
                                setIsOpenEditForm(true);
                            }}
                            sx={{ cursor: 'pointer' }}
                        >
                            <TableCell>{country.id}</TableCell>
                            <TableCell>{country.title}</TableCell>
                            <TableCell>{country.createdAt}</TableCell>
                            <TableCell>{country.updatedAt}</TableCell>
                            <TableCell
                                align="right"
                                sx={{ whiteSpace: 'nowrap' }}
                            >
                                <DeleteCountryButton
                                    country={country}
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

export default CountriesTable;
