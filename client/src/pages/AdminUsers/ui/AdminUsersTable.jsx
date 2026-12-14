import { useState } from 'react';
import { Avatar, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';

import { BlockUserCheckBox } from '../../../features/block-user';
import { baseUrlStatic } from '../../../shared/config';
import { MakeUserAdminButton } from '../../../features/make-user-admin';
import { DeleteUserButton } from '../../../features/delete-user';

function AdminUsersTable({ users, role, setSelectedUser, setIsOpenEditForm, handleUpdated }) {
    const [pendingUserId, setPendingUserId] = useState(null);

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
                aria-label="Users"
            >
                <TableHead>
                    <TableRow sx={{ bgcolor: '#f3f5f7', '& .MuiTableCell-root': { textAlign: 'center' } }}>
                        <TableCell sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>Blocked</TableCell>
                        <TableCell sx={{ fontWeight: 700 }}>Name</TableCell>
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
                    {users.map((user) => (
                        <TableRow
                            key={user.id}
                            hover
                            onClick={() => {
                                setSelectedUser(user);
                                setIsOpenEditForm(true);
                            }}
                            sx={{ cursor: 'pointer' }}
                        >
                            <TableCell onClick={(event) => event.stopPropagation()}>
                                <BlockUserCheckBox
                                    user={user}
                                    pendingUserId={pendingUserId}
                                />
                            </TableCell>
                            <TableCell sx={{ fontWeight: 600, whiteSpace: 'nowrap' }}>{user.fullName}</TableCell>
                            <TableCell>
                                <Avatar
                                    src={user?.image ? `${baseUrlStatic}/users/${user.image}` : undefined}
                                    alt={user?.fullName || 'Someone User'}
                                    sx={{ width: 80, height: 80, bgcolor: '#133958' }}
                                />
                            </TableCell>
                            <TableCell>{user.email}</TableCell>
                            <TableCell>{user.phone}</TableCell>
                            <TableCell>{user.age}</TableCell>
                            <TableCell sx={{ textTransform: 'capitalize' }}>{user.sex}</TableCell>
                            <TableCell>{user.createdAt}</TableCell>
                            <TableCell>{user.updatedAt}</TableCell>
                            <TableCell
                                align="right"
                                sx={{ whiteSpace: 'nowrap' }}
                            >
                                {role === 'owner' && (
                                    <MakeUserAdminButton
                                        user={user}
                                        pendingUserId={pendingUserId}
                                        setPendingUserId={setPendingUserId}
                                        onUpdated={handleUpdated}
                                    />
                                )}
                                <DeleteUserButton
                                    user={user}
                                    pendingUserId={pendingUserId}
                                    setPendingUserId={setPendingUserId}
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

export default AdminUsersTable;
