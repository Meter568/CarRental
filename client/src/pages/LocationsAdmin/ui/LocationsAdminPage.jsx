import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Box, Button, Typography } from '@mui/material';

import { NotFound } from '../../../shared/ui/NotFound';
import { CustomPagination } from '../../../shared/ui/CustomPagination';
import SkeletonLocationsTableLoading from './SkeletonLocationsTableLoading';
import { getLocationsThunk } from '../../../entities/locationsAdmin/model/locationSlice';
import { CreateLocationForm } from '../../../features/create-location';
import { EditLocationForm } from '../../../features/edit-location';
import LocationsTable from './LocationsTable';

const LOCATIONS_PER_PAGE = 5;

function LocationsAdminPage() {
    const dispatch = useDispatch();
    const { locations, total, isFetching, error } = useSelector((state) => state.locationsAdminData);

    const [page, setPage] = useState(1);

    const [isOpenCreateForm, setIsOpenCreateForm] = useState(false);
    const [isOpenEditForm, setIsOpenEditForm] = useState(false);

    const [selectedLocation, setSelectedLocation] = useState(null);

    const pageCount = Math.max(1, Math.ceil(total / LOCATIONS_PER_PAGE));
    const currentPage = Math.min(page, pageCount);

    const getLocations = useCallback(
        (pageNumber, result) => dispatch(getLocationsThunk({ page: pageNumber, result })),
        [dispatch],
    );

    useEffect(() => {
        const timerId = setTimeout(() => getLocations(currentPage, LOCATIONS_PER_PAGE), 300);
        return () => clearTimeout(timerId);
    }, [getLocations, currentPage]);

    return (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography
                    variant="h5"
                    component="h5"
                >
                    Locations
                </Typography>
                <Button
                    variant="contained"
                    onClick={() => setIsOpenCreateForm(true)}
                >
                    Create location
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
                            onClick={() => getLocations(currentPage, LOCATIONS_PER_PAGE)}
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
                        <SkeletonLocationsTableLoading count={LOCATIONS_PER_PAGE} />
                    ) : locations.length === 0 && !error ? (
                        <NotFound
                            heading={'No locations found'}
                            text={'Create a new location.'}
                        />
                    ) : locations.length === 0 ? null : (
                        <LocationsTable
                            locations={locations}
                            setSelectedLocation={setSelectedLocation}
                            setIsOpenEditForm={setIsOpenEditForm}
                            handleUpdated={() => {
                                getLocations(currentPage, LOCATIONS_PER_PAGE);
                            }}
                        />
                    )}
                    {total > LOCATIONS_PER_PAGE && (
                        <CustomPagination
                            pageCount={pageCount}
                            page={currentPage}
                            setPage={setPage}
                            isFetching={isFetching}
                            aria_label={'Locations pagination'}
                        />
                    )}
                </Box>
            </Box>
            {isOpenCreateForm && (
                <CreateLocationForm
                    onClose={() => {
                        setIsOpenCreateForm(false);
                        getLocations(currentPage, LOCATIONS_PER_PAGE);
                    }}
                />
            )}
            {isOpenEditForm && (
                <EditLocationForm
                    values={selectedLocation}
                    onUpdated={() => {
                        getLocations(currentPage, LOCATIONS_PER_PAGE);
                    }}
                    onClose={() => {
                        setIsOpenEditForm(false);
                        setSelectedLocation(null);
                    }}
                />
            )}
        </Box>
    );
}

export default LocationsAdminPage;
