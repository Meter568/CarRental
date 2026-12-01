import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import {
    Alert,
    Avatar,
    Box,
    Button,
    Checkbox,
    IconButton,
    Pagination,
    Paper,
    Skeleton,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Tooltip,
    Typography,
} from '@mui/material';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

import { blockUserThunk, getUsersThunk, setFullName } from '../../../entities/users/model/usersSlice';
import * as API from '../../../shared/api';
import { baseUrlStatic } from '../../../shared/config';
import { CreateUserForm } from '../../../features/create-user';
import { EditUserForm } from '../../../features/edit-user';

const USERS_PER_PAGE = 5;

function AdminUsers() {
    const dispatch = useDispatch();
    const { users, total, isFetching, error, fullName } = useSelector((state) => state.usersData);
    const role = useSelector((state) => state.userData.data?.role);
    const [page, setPage] = useState(1);
    const [pendingUserId, setPendingUserId] = useState(null);

    const [isOpenCreateForm, setIsOpenCreateForm] = useState(false);

    const [selectedUser, setSelectedUser] = useState(null);
    const [isOpenEditForm, setIsOpenEditForm] = useState(false);

    useEffect(() => {
        const timerId = setTimeout(() => {
            dispatch(getUsersThunk({ page, result: USERS_PER_PAGE, fullName }));
        }, 300);
        return () => clearTimeout(timerId);
    }, [dispatch, page, fullName]);

    const pageCount = Math.max(1, Math.ceil(total / USERS_PER_PAGE));

    useEffect(() => {
        if (page > pageCount) {
            setPage(pageCount);
        }
    }, [page, pageCount]);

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

    const runUserAction = async (userId, action, successMessage) => {
        setPendingUserId(userId);

        try {
            await action();
            await dispatch(getUsersThunk({ page, result: USERS_PER_PAGE, fullName })).unwrap();
            toast.success(successMessage);
        } catch (requestError) {
            toast.error(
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

    const handleMakeUserAdmin = async (id) => {
        runUserAction(id, () => API.makeUserAdmin(id), 'The selected user was granted the administrator role.');
    };

    const handleDelete = (user) => {
        if (window.confirm(`Delete ${user.fullName}?`)) {
            runUserAction(user.id, () => API.deleteUser(user.id), 'User deleted successfully.');
        }
    };

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h5">Users</Typography>
                <TextField
                    label="Search user"
                    variant="outlined"
                    size="small"
                    value={fullName}
                    onChange={(event) => {
                        dispatch(setFullName(event.target.value));
                        setPage(1);
                    }}
                />
                <Button
                    variant="contained"
                    onClick={() => setIsOpenCreateForm(true)}
                >
                    Create user
                </Button>
            </Box>
            {error && (
                <Alert
                    severity="error"
                    sx={{ mb: 2 }}
                    action={
                        <Button
                            color="inherit"
                            size="small"
                            onClick={() => dispatch(getUsersThunk({ page, result: USERS_PER_PAGE, fullName }))}
                        >
                            Retry
                        </Button>
                    }
                >
                    {error}
                </Alert>
            )}
            {isFetching ? (
                <TableContainer
                    component={Paper}
                    variant="outlined"
                    sx={{ borderRadius: 1 }}
                >
                    <Table
                        sx={{ minWidth: 720 }}
                        aria-label="Loading users"
                    >
                        <TableHead>
                            <TableRow sx={{ bgcolor: '#f3f5f7', '& .MuiTableCell-root': { textAlign: 'center' } }}>
                                {[
                                    'Blocked',
                                    'Name',
                                    'Image',
                                    'Email',
                                    'Age',
                                    'Sex',
                                    'Created At',
                                    'Updated At',
                                    'Actions',
                                ].map((column) => (
                                    <TableCell
                                        key={column}
                                        sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}
                                    >
                                        {column}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {[...Array(USERS_PER_PAGE).keys()].map((rowIndex) => (
                                <TableRow key={`skeleton-row-${rowIndex}`}>
                                    {[...Array(9).keys()].map((cellIndex) => (
                                        <TableCell key={`skeleton-cell-${cellIndex}`}>
                                            <Skeleton
                                                variant={
                                                    cellIndex === 0 || cellIndex === 2
                                                        ? 'circular'
                                                        : cellIndex === 8
                                                          ? 'rounded'
                                                          : 'text'
                                                }
                                                width={
                                                    cellIndex === 0
                                                        ? 24
                                                        : cellIndex === 2
                                                          ? 64
                                                          : cellIndex === 8
                                                            ? 88
                                                            : '80%'
                                                }
                                                height={cellIndex === 2 ? 64 : cellIndex === 8 ? 32 : 24}
                                            />
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            ) : users.length === 0 && !error ? (
                <Typography
                    color="text.secondary"
                    sx={{ py: 3 }}
                >
                    No users found.
                </Typography>
            ) : users.length === 0 ? null : (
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
                        <TableBody sx={{ '& .MuiTableCell-root': { textAlign: 'center' } }}>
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
                                                    handleMakeUserAdmin(user.id);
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
            {total > USERS_PER_PAGE && (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
                    <Pagination
                        count={pageCount}
                        page={page}
                        onChange={(_, value) => setPage(value)}
                        disabled={isFetching}
                        aria-label="Users pagination"
                    />
                </Box>
            )}
            {isOpenCreateForm && (
                <CreateUserForm
                    onClose={() => {
                        setIsOpenCreateForm(false);
                        dispatch(getUsersThunk({ page, result: USERS_PER_PAGE, fullName }));
                    }}
                />
            )}
            {isOpenEditForm && (
                <EditUserForm
                    values={selectedUser}
                    onUpdated={() => {
                        dispatch(getUsersThunk({ page, result: USERS_PER_PAGE, fullName }));
                    }}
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
