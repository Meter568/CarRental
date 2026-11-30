import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import {
    Alert,
    Avatar,
    Box,
    Button,
    Checkbox,
    CircularProgress,
    IconButton,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Tooltip,
    Typography,
} from '@mui/material';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

import { blockUserThunk, getUsersThunk, makeAdminThunk } from '../../../entities/users/model/usersSlice';
import * as API from '../../../shared/api';
import { baseUrlStatic } from '../../../shared/config';
import { CreateUserForm } from '../../../features/create-user';
import { EditUserForm } from '../../../features/edit-user';

function AdminUsers() {
    const dispatch = useDispatch();
    const { users, isFetching, error } = useSelector((state) => state.usersData);
    const role = useSelector((state) => state.userData.data?.role);
    const [pendingUserId, setPendingUserId] = useState(null);
    const [actionError, setActionError] = useState('');

    const [isOpenCreateForm, setIsOpenCreateForm] = useState(false);

    const [selectedUser, setSelectedUser] = useState(null);
    const [isOpenEditForm, setIsOpenEditForm] = useState(false);

    useEffect(() => {
        dispatch(getUsersThunk());
    }, [dispatch]);

    const blockUser = async (id, isBlocked) => {
        try {
            dispatch(blockUserThunk({ id, isBlocked }));
            if (isBlocked) {
                toast.success(`The selected user has been blocked.`);
            } else {
                toast.success(`The selected user has been unblocked.`);
            }
        } catch (error) {
            toast.error(error.message || 'Failed to ban the selected user');
        }
    };

    const makeUserAdmin = async (id) => {
        try {
            dispatch(makeAdminThunk(id));
            toast.success(`The selected user was granted the administrator role.`);
        } catch (error) {
            toast.error(error.message || 'Failed to assign the administrator role to the selected user');
        }
    };

    const runUserAction = async (userId, action) => {
        setPendingUserId(userId);
        setActionError('');

        try {
            await action();
            await dispatch(getUsersThunk()).unwrap();
        } catch (requestError) {
            setActionError(
                requestError.response?.data?.[0]?.message ||
                    requestError.response?.data?.message ||
                    requestError.message ||
                    String(requestError) ||
                    'Could not update user',
            );
        } finally {
            setPendingUserId(null);
        }
    };

    const handleDelete = (user) => {
        if (window.confirm(`Delete ${user.fullName}?`)) {
            runUserAction(user.id, () => API.deleteUser(user.id));
        }
    };

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h5">Users</Typography>
                <Button
                    variant="contained"
                    onClick={() => setIsOpenCreateForm(true)}
                >
                    Create user
                </Button>
            </Box>
            {isFetching ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
                    <CircularProgress size={28} />
                </Box>
            ) : users.length === 0 ? (
                <Typography
                    color="text.secondary"
                    sx={{ py: 3 }}
                >
                    No users found.
                </Typography>
            ) : (
                <TableContainer
                    component={Paper}
                    variant="outlined"
                    sx={{ borderRadius: 1 }}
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
                        <TableBody>
                            {users.map((user) => (
                                <TableRow
                                    key={user.id}
                                    hover
                                    onClick={() => {
                                        setSelectedUser(user);
                                        setIsOpenEditForm(true);
                                    }}
                                >
                                    <TableCell onClick={(event) => event.stopPropagation()}>
                                        <Checkbox
                                            checked={Boolean(user.isBlocked)}
                                            disabled={pendingUserId === user.id}
                                            onChange={(event) => blockUser(user.id, event.target.checked)}
                                        />
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
                                        {user.fullName}
                                    </TableCell>
                                    <TableCell>
                                        <Avatar
                                            src={user?.image ? `${baseUrlStatic}/users/${user.image}` : undefined}
                                            alt={user?.fullName || 'Someone User'}
                                            sx={{ width: 80, height: 80, bgcolor: '#133958' }}
                                        />
                                    </TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell>{user.age}</TableCell>
                                    <TableCell sx={{ textTransform: 'capitalize' }}>{user.sex}</TableCell>
                                    <TableCell>{user.createdAt}</TableCell>
                                    <TableCell>{user.updatedAt}</TableCell>
                                    <TableCell
                                        align="right"
                                        sx={{ whiteSpace: 'nowrap' }}
                                    >
                                        {role === 'super_admin' && (
                                            <Button
                                                size="small"
                                                startIcon={<AdminPanelSettingsOutlinedIcon />}
                                                disabled={pendingUserId === user.id}
                                                onClick={(event) => {
                                                    event.stopPropagation();
                                                    makeUserAdmin(user.id);
                                                }}
                                                sx={{ mr: 1 }}
                                            >
                                                Make admin
                                            </Button>
                                        )}
                                        <Tooltip title="Delete user">
                                            <span>
                                                <IconButton
                                                    color="error"
                                                    aria-label={`Delete ${user.fullName}`}
                                                    disabled={pendingUserId === user.id}
                                                    onClick={(event) => {
                                                        event.stopPropagation();
                                                        handleDelete(user);
                                                    }}
                                                >
                                                    <DeleteOutlinedIcon />
                                                </IconButton>
                                            </span>
                                        </Tooltip>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
            {isOpenCreateForm && <CreateUserForm onClose={() => setIsOpenCreateForm(false)} />}
            {isOpenEditForm && (
                <EditUserForm
                    values={selectedUser}
                    onClose={() => {
                        setIsOpenEditForm(false);
                        setSelectedUser(null);
                    }}
                />
            )}
        </Box>
    );
}

export default AdminUsers;
