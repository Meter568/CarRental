import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    Alert,
    Box,
    Button,
    Typography,
} from '@mui/material';

import { getEnginesThunk, setEngineTitle } from '../../../entities/engines';
import { NotFound } from '../../../shared/ui/NotFound';
import { CustomPagination } from '../../../shared/ui/CustomPagination';
import { CreateEngineForm } from '../../../features/create-engine';
import { EditEngineForm } from '../../../features/edit-engine';
import EnginesFilter from './EnginesFilter';
import SkeletonEnginesTableLoading from './SkeletonEnginesTableLoading';
import EnginesTable from './EnginesTable';

const ENGINES_PER_PAGE = 5;

function EnginesPage() {
    const dispatch = useDispatch();
    const { engines, total, isFetching, error, title } = useSelector((state) => state.enginesData);

    const [page, setPage] = useState(1);

    const [isOpenCreateForm, setIsOpenCreateForm] = useState(false);
    const [isOpenEditForm, setIsOpenEditForm] = useState(false);

    const [selectedEngine, setSelectedEngine] = useState(null);

    const pageCount = Math.max(1, Math.ceil(total / ENGINES_PER_PAGE));
    const currentPage = Math.min(page, pageCount);

    const getEngines = useCallback(
        (pageNumber, result, title) => dispatch(getEnginesThunk({ page: pageNumber, result, title })),
        [dispatch],
    );

    useEffect(() => {
        const timerId = setTimeout(() => {
            getEngines(currentPage, ENGINES_PER_PAGE, title);
        }, 300);
        return () => clearTimeout(timerId);
    }, [dispatch, getEngines, currentPage, title]);

    return (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography
                    variant="h5"
                    component="h5"
                >
                    Engines
                </Typography>
                <Button
                    variant="contained"
                    onClick={() => setIsOpenCreateForm(true)}
                >
                    Create engine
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
                            onClick={() => getEngines(currentPage, ENGINES_PER_PAGE, title)}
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
                <EnginesFilter
                    title={title}
                    handleTitleChange={(event) => {
                        dispatch(setEngineTitle(event.target.value));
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
                        <SkeletonEnginesTableLoading count={ENGINES_PER_PAGE} />
                    ) : engines.length === 0 && !error ? (
                        <NotFound
                            heading={'No engines found'}
                            text={'Try changing the search query or create a new engine.'}
                        />
                    ) : engines.length === 0 ? null : (
                        <EnginesTable
                            engines={engines}
                            setSelectedEngine={setSelectedEngine}
                            setIsOpenEditForm={setIsOpenEditForm}
                            handleUpdated={() => {
                                getEngines(currentPage, ENGINES_PER_PAGE, title);
                            }}
                        />
                    )}
                    {total > ENGINES_PER_PAGE && (
                        <CustomPagination
                            pageCount={pageCount}
                            page={currentPage}
                            setPage={setPage}
                            isFetching={isFetching}
                            aria_label={'Engines pagination'}
                        />
                    )}
                </Box>
            </Box>
            {isOpenCreateForm && (
                <CreateEngineForm
                    onClose={() => {
                        setIsOpenCreateForm(false);
                        getEngines(currentPage, ENGINES_PER_PAGE, title);
                    }}
                />
            )}
            {isOpenEditForm && (
                <EditEngineForm
                    values={selectedEngine}
                    onUpdated={() => {
                        getEngines(currentPage, ENGINES_PER_PAGE, title);
                    }}
                    onClose={() => {
                        setIsOpenEditForm(false);
                        setSelectedEngine(null);
                    }}
                />
            )}
        </Box>
    );
}

export default EnginesPage;
