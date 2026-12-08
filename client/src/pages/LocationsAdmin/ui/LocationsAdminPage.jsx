import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getLocationsThunk } from '../../../entities/locationsAdmin/model/locationSlice';
import {
    Alert,
    Box,
    Button,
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
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

import * as API from '../../../shared/api';
import { NotFound } from '../../../shared/ui/NotFound';
import { CustomPagination } from '../../../shared/ui/CustomPagination';
import SkeletonLoading from './SkeletonLoading';
import { CreateLocationForm } from '../../../features/create-location';
import { EditLocationForm } from '../../../features/edit-location';
import toast from 'react-hot-toast';

const LOCATIONS_PER_DAY = 5;

function LocationsAdminPage() {
    const dispatch = useDispatch();
    const { locations, total, isFetching, error } = useSelector((state) => state.locationsAdminData);

    const [page, setPage] = useState(1);

    const [pendingLocationId, setPendingLocationId] = useState(null);

    const [isOpenCreateForm, setIsOpenCreateForm] = useState(false);
    const [isOpenEditForm, setIsOpenEditForm] = useState(false);

    const [selectedLocation, setSelectedLocation] = useState(null);

    const pageCount = Math.max(1, Math.ceil(total / LOCATIONS_PER_DAY));
    const currentPage = Math.min(page, pageCount);

    const getLocations = useCallback(
        (pageNumber, result) => dispatch(getLocationsThunk({ page: pageNumber, result })),
        [dispatch],
    );

    useEffect(() => {
        const timerId = setTimeout(() => getLocations(currentPage, LOCATIONS_PER_DAY), 300);
        return () => clearTimeout(timerId);
    }, [getLocations, currentPage]);

    const handleDelete = async (location) => {
        if (window.confirm(`Delete ${location.city} ${location.street} ${location.buildingNumber}`)) {
            setPendingLocationId(location.id);
            try {
                await API.deleteLocation(location.id);
                await getLocations(page, LOCATIONS_PER_DAY);
                toast.success('The location deleted successfully');
            } catch (error) {
                toast.error(error.response.data[0].message);
            } finally {
                setPendingLocationId(null);
            }
        }
    };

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
                            onClick={() => getCountries(page, COUNTRIES_PER_PAGE, title)}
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
                        <SkeletonLoading count={LOCATIONS_PER_DAY} />
                    ) : locations.length === 0 && !error ? (
                        <NotFound
                            heading={'No locations found'}
                            text={'Create a new location.'}
                        />
                    ) : locations.length === 0 ? null : (
                        <TableContainer
                            component={Paper}
                            variant="outlined"
                            sx={{ borderRadius: 1 }}
                        >
                            <Table
                                sx={{ minWidth: 720 }}
                                aria-label="Countries"
                            >
                                <TableHead>
                                    <TableRow
                                        sx={{
                                            bgcolor: '#f3f5f7',
                                            '& .MuiTableCell-root': { textAlign: 'center', fontWeight: 700 },
                                        }}
                                    >
                                        <TableCell>Id</TableCell>
                                        <TableCell>City</TableCell>
                                        <TableCell>Street</TableCell>
                                        <TableCell>Building Number</TableCell>
                                        <TableCell>Created At</TableCell>
                                        <TableCell>Updated At</TableCell>
                                        <TableCell align="right">Delete</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody sx={{ '& .MuiTableCell-root': { textAlign: 'center' } }}>
                                    {locations.map((location) => (
                                        <TableRow
                                            key={location.id}
                                            hover
                                            onClick={() => {
                                                setSelectedLocation(location);
                                                setIsOpenEditForm(true);
                                            }}
                                            sx={{ cursor: 'pointer' }}
                                        >
                                            <TableCell>{location.id}</TableCell>
                                            <TableCell>{location.city}</TableCell>
                                            <TableCell>{location.street}</TableCell>
                                            <TableCell>{location.buildingNumber}</TableCell>
                                            <TableCell>{location.createdAt}</TableCell>
                                            <TableCell>{location.updatedAt}</TableCell>
                                            <TableCell
                                                align="right"
                                                sx={{ whiteSpace: 'nowrap' }}
                                            >
                                                <Tooltip title="Delete location">
                                                    <span>
                                                        <IconButton
                                                            color="error"
                                                            aria-label={`Delete ${location.title}`}
                                                            disabled={pendingLocationId === location.id}
                                                            onClick={(event) => {
                                                                event.stopPropagation();
                                                                handleDelete(location);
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
                    {total > LOCATIONS_PER_DAY && (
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
                        getLocations(page, LOCATIONS_PER_DAY);
                    }}
                />
            )}
            {isOpenEditForm && (
                <EditLocationForm
                    values={selectedLocation}
                    onUpdated={() => {
                        getLocations(page, LOCATIONS_PER_DAY);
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
