import { TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Paper } from '@mui/material';

import { DeleteLocationButton } from '../../../features/delete-location';

function LocationsTable({ locations, setSelectedLocation, setIsOpenEditForm, handleUpdated }) {
    return (
        <TableContainer
            component={Paper}
            variant="outlined"
            sx={{ width: '100%', maxWidth: '100%', overflowX: 'auto', borderRadius: 1 }}
        >
            <Table
                sx={{ minWidth: 720 }}
                aria-label="Locations"
            >
                <TableHead>
                    <TableRow
                        sx={{
                            bgcolor: '#f3f5f7',
                            '& .MuiTableCell-root': { textAlign: 'center', fontWeight: 700 },
                        }}
                    >
                        <TableCell>Id</TableCell>
                        <TableCell>City</TableCell>
                        <TableCell>Street</TableCell>
                        <TableCell>Building Number</TableCell>
                        <TableCell>Created At</TableCell>
                        <TableCell>Updated At</TableCell>
                        <TableCell align="right">Delete</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody sx={{ '& .MuiTableCell-root': { textAlign: 'center' } }}>
                    {locations.map((location) => (
                        <TableRow
                            key={location.id}
                            hover
                            onClick={() => {
                                setSelectedLocation(location);
                                setIsOpenEditForm(true);
                            }}
                            sx={{ cursor: 'pointer' }}
                        >
                            <TableCell>{location.id}</TableCell>
                            <TableCell>{location.city}</TableCell>
                            <TableCell>{location.street}</TableCell>
                            <TableCell>{location.buildingNumber}</TableCell>
                            <TableCell>{location.createdAt}</TableCell>
                            <TableCell>{location.updatedAt}</TableCell>
                            <TableCell
                                align="right"
                                sx={{ whiteSpace: 'nowrap' }}
                            >
                                <DeleteLocationButton
                                    location={location}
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

export default LocationsTable;
