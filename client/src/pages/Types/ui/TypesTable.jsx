import { Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';

import { baseUrlStatic } from '../../../shared/config';
import { DeleteTypeButton } from '../../../features/delete-type';

function TypesTable({ types, setSelectedType, setIsOpenEditForm, handleUpdated }) {
    return (
        <TableContainer
            component={Paper}
            variant="outlined"
            sx={{ borderRadius: 1 }}
        >
            <Table
                sx={{ minWidth: 720 }}
                aria-label="Types"
            >
                <TableHead>
                    <TableRow
                        sx={{
                            bgcolor: '#f3f5f7',
                            '& .MuiTableCell-root': { textAlign: 'center', fontWeight: 700 },
                        }}
                    >
                        <TableCell>Id</TableCell>
                        <TableCell>Image</TableCell>
                        <TableCell>Title</TableCell>
                        <TableCell>Created At</TableCell>
                        <TableCell>Updated At</TableCell>
                        <TableCell align="right">Delete</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody sx={{ '& .MuiTableCell-root': { textAlign: 'center' } }}>
                    {types.map((type) => (
                        <TableRow
                            key={type.id}
                            hover
                            onClick={() => {
                                setSelectedType(type);
                                setIsOpenEditForm(true);
                            }}
                            sx={{ cursor: 'pointer' }}
                        >
                            <TableCell>{type.id}</TableCell>
                            <TableCell sx={{ display: 'flex', justifyContent: 'center' }}>
                                {type.image && (
                                    <Box
                                        component="img"
                                        src={`${baseUrlStatic}/types/${type.image}`}
                                        alt={type.title}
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
                            <TableCell>{type.title}</TableCell>
                            <TableCell>{type.createdAt}</TableCell>
                            <TableCell>{type.updatedAt}</TableCell>
                            <TableCell
                                align="right"
                                sx={{ whiteSpace: 'nowrap' }}
                            >
                                <DeleteTypeButton
                                    type={type}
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

export default TypesTable;
