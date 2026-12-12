import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Box, Button, Typography } from '@mui/material';

import { getTransmissionsThunk, setTransmissionTitle } from '../../../entities/transmissions';
import { CustomPagination } from '../../../shared/ui/CustomPagination';
import { NotFound } from '../../../shared/ui/NotFound';
import { CreateTransmissionForm } from '../../../features/create-transmission';
import { EditTransmissionForm } from '../../../features/edit-transmission';
import TransmissionsFilter from './TransmissionsFilter';
import SkeletonTransmissionsTableLoading from './SkeletonTransmissionsTableLoading';
import TransmissionsTable from './TransmissionsTable';

const TRANSMISSIONS_PER_PAGE = 5;

function TransmissionsPage() {
    const dispatch = useDispatch();
    const { transmissions, total, isFetching, error, title } = useSelector((state) => state.transmissionsData);

    const [page, setPage] = useState(1);

    const [isOpenCreateForm, setIsOpenCreateForm] = useState(false);
    const [isOpenEditForm, setIsOpenEditForm] = useState(false);

    const [selectedTransmission, setSelectedTransmission] = useState(null);

    const pageCount = Math.max(1, Math.ceil(total / TRANSMISSIONS_PER_PAGE));
    const currentPage = Math.min(page, pageCount);

    const getTransmissions = useCallback(
        (pageNumber, result, title) => dispatch(getTransmissionsThunk({ page: pageNumber, result, title })),
        [dispatch],
    );

    useEffect(() => {
        const timerId = setTimeout(() => {
            getTransmissions(currentPage, TRANSMISSIONS_PER_PAGE, title);
        }, 300);
        return () => clearTimeout(timerId);
    }, [dispatch, getTransmissions, currentPage, title]);

    return (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography
                    variant="h5"
                    component="h5"
                >
                    Transmissions
                </Typography>
                <Button
                    variant="contained"
                    onClick={() => setIsOpenCreateForm(true)}
                >
                    Create transmission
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
                            onClick={() => getTransmissions(currentPage, ENGINES_PER_PAGE, title)}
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
                    flexDirection: { xs: 'column', md: 'row' },
                }}
            >
                <TransmissionsFilter
                    title={title}
                    handleTitleChange={(event) => {
                        dispatch(setTransmissionTitle(event.target.value));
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
                        <SkeletonTransmissionsTableLoading count={TRANSMISSIONS_PER_PAGE} />
                    ) : transmissions.length === 0 && !error ? (
                        <NotFound
                            heading={'No transmissions found'}
                            text={'Try changing the search query or create a new transmission.'}
                        />
                    ) : transmissions.length === 0 ? null : (
                        <TransmissionsTable
                            transmissions={transmissions}
                            setSelectedTransmission={setSelectedTransmission}
                            setIsOpenEditForm={setIsOpenEditForm}
                            handleUpdated={() => {
                                getTransmissions(currentPage, TRANSMISSIONS_PER_PAGE, title);
                            }}
                        />
                    )}
                    {total > TRANSMISSIONS_PER_PAGE && (
                        <CustomPagination
                            pageCount={pageCount}
                            page={currentPage}
                            setPage={setPage}
                            isFetching={isFetching}
                            aria_label={'Transmissions pagination'}
                        />
                    )}
                </Box>
            </Box>
            {isOpenCreateForm && (
                <CreateTransmissionForm
                    onClose={() => {
                        setIsOpenCreateForm(false);
                        getTransmissions(currentPage, TRANSMISSIONS_PER_PAGE, title);
                    }}
                />
            )}
            {isOpenEditForm && (
                <EditTransmissionForm
                    values={selectedTransmission}
                    onUpdated={() => {
                        getTransmissions(currentPage, TRANSMISSIONS_PER_PAGE, title);
                    }}
                    onClose={() => {
                        setIsOpenEditForm(false);
                        setSelectedTransmission(null);
                    }}
                />
            )}
        </Box>
    );
}

export default TransmissionsPage;
