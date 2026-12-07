import { Alert, Box, Button, Typography } from '@mui/material';
import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CarCard, getCarFilterOptionsThunk, getCarsThunk } from '../../../entities/cars';
import { CustomPagination } from '../../../shared/ui/CustomPagination';
import SkeletonLoading from './SkeletonLoading';
import Filter from './Filter';

const CARS_PER_PAGE = 9;

const EMPTY_FILTERS = {
    model: '',
    year: '',
    seats: '',
    brandId: '',
    typeId: '',
    engineId: '',
    transmissionId: '',
};

function CarsPage() {
    const dispatch = useDispatch();
    const { cars, total, isFetching, error, filterOptions, isFetchingFilterOptions, filterOptionsError } = useSelector(
        (state) => state.carsData,
    );

    const [page, setPage] = useState(1);
    const [filters, setFilters] = useState(EMPTY_FILTERS);

    const pageCount = Math.max(1, Math.ceil(total / CARS_PER_PAGE));
    const currentPage = Math.min(page, pageCount);

    const getCars = useCallback(
        (pageNumber, result, activeFilters) => dispatch(getCarsThunk({ page: pageNumber, result, ...activeFilters })),
        [dispatch],
    );

    useEffect(() => {
        dispatch(getCarFilterOptionsThunk());
    }, [dispatch]);

    useEffect(() => {
        const timeoutId = setTimeout(() => getCars(currentPage, CARS_PER_PAGE, filters), 300);
        return () => clearTimeout(timeoutId);
    }, [currentPage, filters, getCars]);

    const handleFilterChange = (field, value) => {
        setFilters((currentFilters) => ({ ...currentFilters, [field]: value }));
        setPage(1);
    };

    const handleClearFilters = () => {
        setFilters(EMPTY_FILTERS);
        setPage(1);
    };

    const handleRetryFilterOptions = () => dispatch(getCarFilterOptionsThunk());

    return (
        <Box
            sx={{
                width: '100%',
                maxWidth: 1440,
                mx: 'auto',
                mt: { xs: '76px', sm: '90px' },
                py: { xs: 4, md: 6 },
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    alignItems: { xs: 'flex-start', sm: 'flex-end' },
                    justifyContent: 'space-between',
                    gap: 2,
                    mb: 3,
                }}
            >
                <Box>
                    <Typography
                        component="p"
                        variant="overline"
                        sx={{ color: 'success.dark', fontWeight: 700 }}
                    >
                        Find your next drive
                    </Typography>
                    <Typography
                        component="h3"
                        variant="h3"
                        sx={{ fontSize: { xs: 32, md: 40 }, fontWeight: 700 }}
                    >
                        Available cars
                    </Typography>
                </Box>
                <Typography
                    color="text.secondary"
                    sx={{ pb: 0.75, whiteSpace: 'nowrap' }}
                >
                    {total} {total === 1 ? 'car' : 'cars'} found
                </Typography>
            </Box>

            {error && (
                <Alert
                    severity="error"
                    sx={{ mb: 2 }}
                    action={
                        <Button
                            color="inherit"
                            size="small"
                            onClick={() => getCars(currentPage, CARS_PER_PAGE, filters)}
                        >
                            Retry
                        </Button>
                    }
                >
                    {error.message || 'Failed to load cars.'}
                </Alert>
            )}

            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', md: '250px minmax(0, 1fr)' },
                    alignItems: 'stretch',
                    gap: { xs: 2, md: 3 },
                }}
            >
                <Filter
                    filterOptions={filterOptions}
                    isFetchingFilterOptions={isFetchingFilterOptions}
                    filterOptionsError={filterOptionsError}
                    filters={filters}
                    onFilterChange={handleFilterChange}
                    onClear={handleClearFilters}
                    onRetryOptions={handleRetryFilterOptions}
                />
                <Box sx={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: {
                                xs: '1fr',
                                sm: 'repeat(2, minmax(0, 1fr))',
                                xl: 'repeat(3, minmax(0, 1fr))',
                            },
                            gridTemplateRows: !isFetching && !cars.length ? 'minmax(0, 1fr)' : undefined,
                            gap: 3,
                            flex: 1,
                            minHeight: 0,
                            mb: !isFetching && !cars.length ? 0 : 3,
                        }}
                    >
                        {isFetching ? (
                            Array.from({ length: CARS_PER_PAGE }, (_, index) => <SkeletonLoading key={index} />)
                        ) : cars.length ? (
                            cars.map((car) => (
                                <CarCard
                                    key={car.id}
                                    car={car}
                                />
                            ))
                        ) : (
                            <Box
                                sx={{
                                    gridColumn: '1 / -1',
                                    py: 8,
                                    textAlign: 'center',
                                    border: '1px dashed',
                                    borderColor: 'divider',
                                    borderRadius: 1,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'center',
                                }}
                            >
                                <Typography
                                    component="h2"
                                    variant="h6"
                                    sx={{ mb: 0.5 }}
                                >
                                    No cars match these filters
                                </Typography>
                                <Typography color="text.secondary">
                                    Try changing or clearing your search criteria.
                                </Typography>
                            </Box>
                        )}
                    </Box>
                    {total > CARS_PER_PAGE && (
                        <CustomPagination
                            pageCount={pageCount}
                            page={currentPage}
                            setPage={setPage}
                            isFetching={isFetching}
                            aria_label="Cars pagination"
                        />
                    )}
                </Box>
            </Box>
        </Box>
    );
}

export default CarsPage;
