import { useState } from 'react';
import { Avatar, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';

import { baseUrlStatic } from '../../../shared/config';
import { BlockAdminCheckBox } from '../../../features/block-admin';
import { MakeAdminUserButton } from '../../../features/make-admin-user';
import { DeleteAdminButton } from '../../../features/delete-admin';

function AdminsTable({ admins, role, setSelectedAdmin, setIsOpenEditForm, handleUpdated }) {
    const [pendingAdminId, setPendingAdminId] = useState(null);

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
                aria-label="Admins"
            >
                <TableHead>
                    <TableRow sx={{ bgcolor: '#f3f5f7', '& .MuiTableCell-root': { textAlign: 'center' } }}>
                        <TableCell sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>Blocked</TableCell>
                        <TableCell sx={{ fontWeight: 700 }}>Full Name</TableCell>
                        <TableCell sx={{ fontWeight: 700 }}>Image</TableCell>
                        <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
                        <TableCell sx={{ fontWeight: 700 }}>Phone</TableCell>
                        <TableCell sx={{ fontWeight: 700 }}>Age</TableCell>
                        <TableCell sx={{ fontWeight: 700 }}>Sex</TableCell>
                        <TableCell sx={{ fontWeight: 700 }}>Created At</TableCell>
                        <TableCell sx={{ fontWeight: 700 }}>Updated At</TableCell>
                        <TableCell
                            align="right"
                            sx={{ fontWeight: 700 }}
                        >
                            Actions
                        </TableCell>
                    </TableRow>
                </TableHead>
                <TableBody sx={{ '& .MuiTableCell-root': { textAlign: 'center' } }}>
                    {admins.map((admin) => (
                        <TableRow
                            key={admin.id}
                            hover
                            onClick={() => {
                                setSelectedAdmin(admin);
                                setIsOpenEditForm(true);
                            }}
                            sx={{ cursor: 'pointer' }}
                        >
                            <TableCell onClick={(event) => event.stopPropagation()}>
                                <BlockAdminCheckBox
                                    admin={admin}
                                    pendingAdminId={pendingAdminId}
                                />
                            </TableCell>
                            <TableCell sx={{ fontWeight: 600, whiteSpace: 'nowrap' }}>{admin.fullName}</TableCell>
                            <TableCell>
                                <Avatar
                                    src={admin?.image ? `${baseUrlStatic}/users/${admin.image}` : undefined}
                                    alt={admin?.fullName || 'Someone Admin'}
                                    sx={{ width: 80, height: 80, bgcolor: '#133958' }}
                                />
                            </TableCell>
                            <TableCell>{admin.email}</TableCell>
                            <TableCell>{admin.phone}</TableCell>
                            <TableCell>{admin.age}</TableCell>
                            <TableCell sx={{ textTransform: 'capitalize' }}>{admin.sex}</TableCell>
                            <TableCell>{admin.createdAt}</TableCell>
                            <TableCell>{admin.updatedAt}</TableCell>
                            <TableCell
                                align="right"
                                sx={{ whiteSpace: 'nowrap' }}
                            >
                                {role === 'owner' && (
                                    <MakeAdminUserButton
                                        admin={admin}
                                        pendingAdminId={pendingAdminId}
                                        setPendingAdminId={setPendingAdminId}
                                        onUpdated={handleUpdated}
                                    />
                                )}
                                <DeleteAdminButton
                                    admin={admin}
                                    pendingAdminId={pendingAdminId}
                                    setPendingAdminId={setPendingAdminId}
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

export default AdminsTable;
