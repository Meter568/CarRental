import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { blockAdminThunk, getAdminsThunk, setFullName } from '../../../entities/admins/model/adminsSlice';
import toast from 'react-hot-toast';
import {
    Alert,
    Avatar,
    Box,
    Button,
    Checkbox,
    IconButton,
    Paper,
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
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import { NotFound } from '../../../shared/ui/NotFound';
import { TableSkeleton } from '../../../shared/ui/TableSkeleton';
import * as API from '../../../shared/api';
import { baseUrlStatic } from '../../../shared/config';
import { CustomPagination } from '../../../shared/ui/CustomPagination';
import { CreateAdminForm } from '../../../features/create-admin';
import { EditAdminForm } from '../../../features/edit-admin';

const ADMINS_PER_PAGE = 5;

function AdminsPage() {
    const dispatch = useDispatch();
    const { admins, total, isFetching, error, fullName } = useSelector((state) => state.adminsData);
    const role = useSelector((state) => state.userData.data?.role);

    const [page, setPage] = useState(1);
    const [pendingAdminId, setPendingAdminId] = useState(null);

    const [isOpenCreateForm, setIsOpenCreateForm] = useState(false);
    const [isOpenEditForm, setIsOpenEditForm] = useState(false);

    const [selectedAdmin, setSelectedAdmin] = useState(null);

    useEffect(() => {
        const timerId = setTimeout(() => {
            dispatch(getAdminsThunk({ page, result: ADMINS_PER_PAGE, fullName }));
        }, 300);
        return () => clearTimeout(timerId);
    }, [dispatch, page, fullName]);

    const pageCount = Math.max(1, Math.ceil(total / ADMINS_PER_PAGE));

    useEffect(() => {
        if (page > pageCount) {
            setPage(pageCount);
        }
    }, [page, pageCount]);

    const blockAdmin = async (id, isBlocked) => {
        try {
            dispatch(blockAdminThunk({ id, isBlocked }));
            if (isBlocked) {
                toast.success(`The selected admin has been blocked.`);
            } else {
                toast.success(`The selected admin has been unblocked.`);
            }
        } catch (error) {
            toast.error(error.message || 'Failed to ban the selected admin');
        }
    };

    const runAdminAction = async (adminId, action, successMessage) => {
        setPendingAdminId(adminId);

        try {
            await action();
            dispatch(getAdminsThunk({ page, result: ADMINS_PER_PAGE, fullName }));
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
            setPendingAdminId(null);
        }
    };

    const handleMakeAdminUser = async (id) => {
        runAdminAction(id, () => API.makeAdminUser(id), `The selected admin was granted the user role`);
    };

    const handleDelete = (admin) => {
        if (window.confirm(`Delete ${admin.fullName}?`)) {
            runAdminAction(admin.id, () => API.deleteAdmin(admin.id), 'Admin deleted successfully');
        }
    };

    return (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h5">Admins</Typography>
                <TextField
                    label="Search admin"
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
                    Create admin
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
                            onClick={() => dispatch(getAdminsThunk({ page, result: ADMINS_PER_PAGE, fullName }))}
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
                        aria-label="Loading admins"
                    >
                        <TableHead>
                            <TableRow sx={{ bgcolor: '#f3f5f7', '& .MuiTableCell-root': { textAlign: 'center' } }}>
                                {[
                                    'Blocked',
                                    'Name',
                                    'Image',
                                    'Email',
                                    'Phone',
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
                        <TableSkeleton
                            count={ADMINS_PER_PAGE}
                            columnCount={10}
                        />
                    </Table>
                </TableContainer>
            ) : admins.length === 0 && !error ? (
                <NotFound
                    heading={'No admins found'}
                    text={'Try changing the search query or create a new admin.'}
                />
            ) : admins.length === 0 ? null : (
                <TableContainer
                    component={Paper}
                    variant="outlined"
                    sx={{ borderRadius: 1 }}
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
                                        <Checkbox
                                            checked={Boolean(admin.isBlocked)}
                                            disabled={pendingAdminId === admin.id}
                                            onChange={(event) => blockAdmin(admin.id, event.target.checked)}
                                        />
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
                                        {admin.fullName}
                                    </TableCell>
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
                                            <Button
                                                size="small"
                                                startIcon={<PersonOutlinedIcon />}
                                                disabled={pendingAdminId === admin.id}
                                                onClick={(event) => {
                                                    event.stopPropagation();
                                                    handleMakeAdminUser(admin.id);
                                                }}
                                                sx={{ mr: 1 }}
                                            >
                                                Make user
                                            </Button>
                                        )}
                                        <Tooltip title="Delete user">
                                            <span>
                                                <IconButton
                                                    color="error"
                                                    aria-label={`Delete ${admin.fullName}`}
                                                    disabled={pendingAdminId === admin.id}
                                                    onClick={(event) => {
                                                        event.stopPropagation();
                                                        handleDelete(admin);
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
            {total > ADMINS_PER_PAGE && (
                <CustomPagination
                    pageCount={pageCount}
                    page={page}
                    setPage={setPage}
                    isFetching={isFetching}
                    aria_label={'Admins pagination'}
                />
            )}
            {isOpenCreateForm && (
                <CreateAdminForm
                    onClose={() => {
                        setIsOpenCreateForm(false);
                        dispatch(getAdminsThunk({ page, result: ADMINS_PER_PAGE, fullName }));
                    }}
                />
            )}
            {isOpenEditForm && (
                <EditAdminForm
                    values={selectedAdmin}
                    onUpdated={() => {
                        dispatch(getAdminsThunk({ page, result: ADMINS_PER_PAGE, fullName }));
                    }}
                    onClose={() => {
                        setIsOpenEditForm(false);
                        setSelectedAdmin(null);
                    }}
                />
            )}
        </Box>
    );
}

export default AdminsPage;
