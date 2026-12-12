import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Box, Button, Typography } from '@mui/material';

import { getTypesAdminThunk, setTypeTitle } from '../../../entities/typesAdmin';
import { CustomPagination } from '../../../shared/ui/CustomPagination';
import { CreateTypeForm } from '../../../features/create-type';
import { EditTypeForm } from '../../../features/edit-type';
import { NotFound } from '../../../shared/ui/NotFound';
import TypesFilter from './TypesFilter';
import SkeletonTypesTableLoading from './SkeletonTypesTableLoading';
import TypesTable from './TypesTable';

const TYPES_PER_PAGE = 5;

function TypesPage() {
    const dispatch = useDispatch();
    const { types, total, isFetching, error, title } = useSelector((state) => state.typesAdminData);

    const [page, setPage] = useState(1);

    const [isOpenCreateForm, setIsOpenCreateForm] = useState(false);
    const [isOpenEditForm, setIsOpenEditForm] = useState(false);

    const [selectedType, setSelectedType] = useState(null);

    const pageCount = Math.max(1, Math.ceil(total / TYPES_PER_PAGE));
    const currentPage = Math.min(page, pageCount);

    const getTypes = useCallback(
        (pageNumber, result, title) => dispatch(getTypesAdminThunk({ page: pageNumber, result, title })),
        [dispatch],
    );

    useEffect(() => {
        const timerId = setTimeout(() => {
            getTypes(currentPage, TYPES_PER_PAGE, title);
        }, 300);
        return () => clearTimeout(timerId);
    }, [dispatch, getTypes, currentPage, title]);

    return (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography
                    variant="h5"
                    component="h5"
                >
                    Types
                </Typography>
                <Button
                    variant="contained"
                    onClick={() => setIsOpenCreateForm(true)}
                >
                    Create type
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
                            onClick={() => getTypes(currentPage, TYPES_PER_PAGE, title)}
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
                <TypesFilter
                    title={title}
                    handleTitleChange={(event) => {
                        dispatch(setTypeTitle(event.target.value));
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
                        <SkeletonTypesTableLoading count={TYPES_PER_PAGE} />
                    ) : types.length === 0 && !error ? (
                        <NotFound
                            heading={'No types found'}
                            text={'Try changing the search query or create a new type.'}
                        />
                    ) : types.length === 0 ? null : (
                        <TypesTable
                            types={types}
                            setSelectedType={setSelectedType}
                            setIsOpenEditForm={setIsOpenEditForm}
                            handleUpdated={() => {
                                getTypes(currentPage, TYPES_PER_PAGE, title);
                            }}
                        />
                    )}
                    {total > TYPES_PER_PAGE && (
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
                <CreateTypeForm
                    onClose={() => {
                        setIsOpenCreateForm(false);
                        getTypes(currentPage, TYPES_PER_PAGE, title);
                    }}
                />
            )}
            {isOpenEditForm && (
                <EditTypeForm
                    values={selectedType}
                    onUpdated={() => {
                        getTypes(currentPage, TYPES_PER_PAGE, title);
                    }}
                    onClose={() => {
                        setIsOpenEditForm(false);
                        setSelectedType(null);
                    }}
                />
            )}
        </Box>
    );
}

export default TypesPage;
