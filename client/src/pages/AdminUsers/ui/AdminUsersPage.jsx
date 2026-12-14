import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Box, Button, Typography } from '@mui/material';

import { setUserFullName, setUserEmail, getUsersThunk } from '../../../entities/users';
import { CreateUserForm } from '../../../features/create-user';
import { EditUserForm } from '../../../features/edit-user';
import { NotFound } from '../../../shared/ui/NotFound';
import { CustomPagination } from '../../../shared/ui/CustomPagination';
import SkeletonAdminUsersTableLoading from './SkeletonAdminUsersTableLoading';
import AdminUsersFilter from './AdminUsersFilter';
import AdminUsersTable from './AdminUsersTable';

const USERS_PER_PAGE = 5;

function AdminUsersPage() {
    const dispatch = useDispatch();
    const { users, total, isFetching, error, fullName, email } = useSelector((state) => state.usersData);
    const role = useSelector((state) => state.userData.data?.role);

    const [page, setPage] = useState(1);

    const [isOpenCreateForm, setIsOpenCreateForm] = useState(false);
    const [isOpenEditForm, setIsOpenEditForm] = useState(false);

    const [selectedUser, setSelectedUser] = useState(null);

    const pageCount = Math.max(1, Math.ceil(total / USERS_PER_PAGE));
    const currentPage = Math.min(page, pageCount);

    const getUsers = useCallback(
        (pageNumber, result, fullName, email) => dispatch(getUsersThunk({ page: pageNumber, result, fullName, email })),
        [dispatch],
    );

    useEffect(() => {
        const timerId = setTimeout(() => {
            getUsers(currentPage, USERS_PER_PAGE, fullName, email);
        }, 300);
        return () => clearTimeout(timerId);
    }, [getUsers, currentPage, fullName, email]);

    return (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h5">Users</Typography>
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
                            onClick={() => getUsers(currentPage, USERS_PER_PAGE, fullName, email)}
                        >
                            Retry
                        </Button>
                    }
                >
                    {error}
                </Alert>
            )}
            <Box
                sx={{
                    display: 'flex',
                    flex: 1,
                    minHeight: 0,
                    gap: 2,
                    alignItems: 'flex-start',
                    flexDirection: { xs: 'column', lg: 'row' },
                }}
            >
                <AdminUsersFilter
                    fullName={fullName}
                    email={email}
                    handleFullNameChange={(event) => {
                        dispatch(setUserFullName(event.target.value));
                        setPage(1);
                    }}
                    handleEmailChange={(event) => {
                        dispatch(setUserEmail(event.target.value));
                        setPage(1);
                    }}
                />
                <Box
                    sx={{
                        flex: 1,
                        width: '100%',
                        minWidth: 0,
                        minHeight: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        alignSelf: 'stretch',
                    }}
                >
                    {isFetching ? (
                        <SkeletonAdminUsersTableLoading count={USERS_PER_PAGE} />
                    ) : users.length === 0 && !error ? (
                        <NotFound
                            heading={'No users found'}
                            text={'Try changing the search query or create a new user.'}
                        />
                    ) : users.length === 0 ? null : (
                        <AdminUsersTable
                            users={users}
                            role={role}
                            setSelectedUser={setSelectedUser}
                            setIsOpenEditForm={setIsOpenEditForm}
                            handleUpdated={() => {
                                getUsers(currentPage, USERS_PER_PAGE, fullName, email);
                            }}
                        />
                    )}
                    {total > USERS_PER_PAGE && (
                        <CustomPagination
                            pageCount={pageCount}
                            page={currentPage}
                            setPage={setPage}
                            isFetching={isFetching}
                            aria_label={'Users pagination'}
                        />
                    )}
                </Box>
            </Box>
            {isOpenCreateForm && (
                <CreateUserForm
                    onClose={() => {
                        setIsOpenCreateForm(false);
                        getUsers(currentPage, USERS_PER_PAGE, fullName, email);
                    }}
                />
            )}
            {isOpenEditForm && (
                <EditUserForm
                    values={selectedUser}
                    onUpdated={() => {
                        getUsers(currentPage, USERS_PER_PAGE, fullName, email);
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

export default AdminUsersPage;
