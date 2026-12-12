import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import DeleteTransmissionButton from '../../../features/delete-transmission/ui/DeleteTransmissionButton';

function TransmissionsTable({ transmissions, setSelectedTransmission, setIsOpenEditForm, handleUpdated }) {
    return (
        <TableContainer
            component={Paper}
            variant="outlined"
            sx={{ borderRadius: 1 }}
        >
            <Table
                sx={{ minWidth: 720 }}
                aria-label="Transmissions"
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
                    {transmissions.map((transmission) => (
                        <TableRow
                            key={transmission.id}
                            hover
                            onClick={() => {
                                setSelectedTransmission(transmission);
                                setIsOpenEditForm(true);
                            }}
                            sx={{ cursor: 'pointer' }}
                        >
                            <TableCell>{transmission.id}</TableCell>
                            <TableCell>{transmission.title}</TableCell>
                            <TableCell>{transmission.createdAt}</TableCell>
                            <TableCell>{transmission.updatedAt}</TableCell>
                            <TableCell
                                align="right"
                                sx={{ whiteSpace: 'nowrap' }}
                            >
                                <DeleteTransmissionButton
                                    transmission={transmission}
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

export default TransmissionsTable;
