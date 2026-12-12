import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import DeleteEngineButton from '../../../features/delete-engine/ui/DeleteEngineButton';

function EnginesTable({ engines, setSelectedEngine, setIsOpenEditForm, handleUpdated }) {
    return (
        <TableContainer
            component={Paper}
            variant="outlined"
            sx={{ width: '100%', maxWidth: '100%', overflowX: 'auto', borderRadius: 1 }}
        >
            <Table
                sx={{ minWidth: 720 }}
                aria-label="Engines"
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
                    {engines.map((engine) => (
                        <TableRow
                            key={engine.id}
                            hover
                            onClick={() => {
                                setSelectedEngine(engine);
                                setIsOpenEditForm(true);
                            }}
                            sx={{ cursor: 'pointer' }}
                        >
                            <TableCell>{engine.id}</TableCell>
                            <TableCell>{engine.title}</TableCell>
                            <TableCell>{engine.createdAt}</TableCell>
                            <TableCell>{engine.updatedAt}</TableCell>
                            <TableCell
                                align="right"
                                sx={{ whiteSpace: 'nowrap' }}
                            >
                                <DeleteEngineButton
                                    engine={engine}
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

export default EnginesTable;
