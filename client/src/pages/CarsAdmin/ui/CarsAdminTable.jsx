import { useState } from 'react';
import { Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';

import { baseUrlStatic } from '../../../shared/config';
import { DeleteCarButton } from '../../../features/delete-car';
import ChangeAvailableCarCheckBox from '../../../features/change-available-car/ui/ChangeAvailableCarCheckBox';

function CarsAdminTable({ cars, handleOpenEditForm, handleUpdated }) {
    const [pendingCarId, setPendingCarId] = useState(null);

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
                aria-label="Cars"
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
                <TableBody sx={{ '& .MuiTableCell-root': { textAlign: 'center' } }}>
                    {cars.map((car) => (
                        <TableRow
                            key={car.id}
                            hover
                            onClick={() => handleOpenEditForm(car)}
                            sx={{ cursor: 'pointer' }}
                        >
                            <TableCell>
                                <ChangeAvailableCarCheckBox
                                    car={car}
                                    pendingCarId={pendingCarId}
                                    setPendingCarId={setPendingCarId}
                                />
                            </TableCell>
                            <TableCell sx={{ display: 'flex', justifyContent: 'center' }}>
                                {car.image && (
                                    <Box
                                        component="img"
                                        src={`${baseUrlStatic}/cars/${car.image}`}
                                        alt={`${car.brand ?? ''} ${car.model ?? ''}`.trim()}
                                        loading="lazy"
                                        sx={{
                                            display: 'block',
                                            width: 96,
                                            height: 56,
                                            objectFit: 'contain',
                                        }}
                                    />
                                )}
                            </TableCell>
                            <TableCell>{car.brand}</TableCell>
                            <TableCell>{car.model}</TableCell>
                            <TableCell>{car.color}</TableCell>
                            <TableCell>{car.type}</TableCell>
                            <TableCell>{car.engine}</TableCell>
                            <TableCell>{car.transmission}</TableCell>
                            <TableCell>{car.createdAt}</TableCell>
                            <TableCell>{car.updatedAt}</TableCell>
                            <TableCell
                                align="right"
                                sx={{ whiteSpace: 'nowrap' }}
                            >
                                <DeleteCarButton
                                    car={car}
                                    pendingCarId={pendingCarId}
                                    setPendingCarId={setPendingCarId}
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

export default CarsAdminTable;
