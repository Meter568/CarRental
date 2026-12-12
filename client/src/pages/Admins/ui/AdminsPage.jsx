import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setAdminFullName, setAdminEmail, getAdminsThunk } from '../../../entities/admins';
import { Alert, Box, Button, Typography } from '@mui/material';
import { NotFound } from '../../../shared/ui/NotFound';
import { CustomPagination } from '../../../shared/ui/CustomPagination';
import { CreateAdminForm } from '../../../features/create-admin';
import { EditAdminForm } from '../../../features/edit-admin';
import SkeletonAdminsTableLoading from './SkeletonAdminsTableLoading';
import AdminsFilter from './AdminsFilter';
import AdminsTable from './AdminsTable';

const ADMINS_PER_PAGE = 5;

function AdminsPage() {
    const dispatch = useDispatch();
    const { admins, total, isFetching, error, fullName, email } = useSelector((state) => state.adminsData);
    const role = useSelector((state) => state.userData.data?.role);

    const [page, setPage] = useState(1);

    const [isOpenCreateForm, setIsOpenCreateForm] = useState(false);
    const [isOpenEditForm, setIsOpenEditForm] = useState(false);

    const [selectedAdmin, setSelectedAdmin] = useState(null);

    const pageCount = Math.max(1, Math.ceil(total / ADMINS_PER_PAGE));
    const currentPage = Math.min(page, pageCount);

    const getAdmins = useCallback(
        (pageNumber, result, fullName, email) =>
            dispatch(getAdminsThunk({ page: pageNumber, result, fullName, email })),
        [dispatch],
    );

    useEffect(() => {
        const timerId = setTimeout(() => {
            getAdmins(currentPage, ADMINS_PER_PAGE, fullName, email);
        }, 300);
        return () => clearTimeout(timerId);
    }, [getAdmins, currentPage, fullName, email]);

    return (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h5">Admins</Typography>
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
                            onClick={() => getAdmins(currentPage, ADMINS_PER_PAGE, fullName, email)}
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
                <AdminsFilter
                    fullName={fullName}
                    email={email}
                    handleFullNameChange={(event) => {
                        dispatch(setAdminFullName(event.target.value));
                        setPage(1);
                    }}
                    handleEmailChange={(event) => {
                        dispatch(setAdminEmail(event.target.value));
                        setPage(1);
                    }}
                />
                <Box
                    sx={{
                        flex: 1,
                        width: '100%',
                        minWidth: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        alignSelf: 'stretch',
                    }}
                >
                    {isFetching ? (
                        <SkeletonAdminsTableLoading count={ADMINS_PER_PAGE} />
                    ) : admins.length === 0 && !error ? (
                        <NotFound
                            heading={'No admins found'}
                            text={'Try changing the search query or create a new admin.'}
                        />
                    ) : admins.length === 0 ? null : (
                        <AdminsTable
                            admins={admins}
                            role={role}
                            setSelectedAdmin={setSelectedAdmin}
                            setIsOpenEditForm={setIsOpenEditForm}
                            handleUpdated={() => {
                                getAdmins(currentPage, ADMINS_PER_PAGE, fullName, email);
                            }}
                        />
                    )}
                    {total > ADMINS_PER_PAGE && (
                        <CustomPagination
                            pageCount={pageCount}
                            page={currentPage}
                            setPage={setPage}
                            isFetching={isFetching}
                            aria_label={'Admins pagination'}
                        />
                    )}
                </Box>
            </Box>
            {isOpenCreateForm && (
                <CreateAdminForm
                    onClose={() => {
                        setIsOpenCreateForm(false);
                        getAdmins(currentPage, ADMINS_PER_PAGE, fullName, email);
                    }}
                />
            )}
            {isOpenEditForm && (
                <EditAdminForm
                    values={selectedAdmin}
                    onUpdated={() => {
                        getAdmins(currentPage, ADMINS_PER_PAGE, fullName, email);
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
