import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import {
    Alert,
    Box,
    Button,
    IconButton,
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
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

import * as API from '../../../shared/api';
import {
    getCarsAdminThunk,
    setCarBrand,
    setCarEngine,
    setCarModel,
    setCarTransmission,
    setCarType,
} from '../../../entities/carsAdmin';
import { NotFound } from '../../../shared/ui/NotFound';
import { CustomPagination } from '../../../shared/ui/CustomPagination';
import { baseUrlStatic } from '../../../shared/config';
import { CreateCarForm } from '../../../features/create-car';
import { getBrandsForSelectThunk } from '../../../entities/brands';
import { getTypesForSelectThunk } from '../../../entities/typesAdmin';
import { getEnginesForSelectThunk } from '../../../entities/engines';
import { getTransmissionsForSelectThunk } from '../../../entities/transmissions';
import { EditCarForm } from '../../../features/edit-car';

const CARS_PER_PAGE = 5;

function CarsAdminPage() {
    const dispatch = useDispatch();
    const { cars, total, isFetching, error, model, brand, type, engine, transmission } = useSelector(
        (state) => state.carsAdminData,
    );
    const { brandsForSelect, isFetchingSelect: isFetchingBrandsSelect } = useSelector((state) => state.brandsData);
    const { typesForSelect, isFetchingSelect: isFetchingTypesSelect } = useSelector((state) => state.typesAdminData);
    const { enginesForSelect, isFetchingSelect: isFetchingEnginesSelect } = useSelector((state) => state.enginesData);
    const { transmissionsForSelect, isFetchingSelect: isFetchingTransmissionsSelect } = useSelector(
        (state) => state.transmissionsData,
    );

    const [page, setPage] = useState(1);

    const [pendingCarId, setPendingCarId] = useState(null);

    const [isOpenCreateForm, setIsOpenCreateForm] = useState(false);
    const [isOpenEditForm, setIsOpenEditForm] = useState(false);

    const [selectedCar, setSelectedCar] = useState(null);

    const getCars = (page, result, model, brand, type, engine, transmission) =>
        dispatch(getCarsAdminThunk({ page, result, model, brand, type, engine, transmission }));

    const handleOpenCreateForm = () => {
        if (brandsForSelect.length === 0 && !isFetchingBrandsSelect) {
            dispatch(getBrandsForSelectThunk());
        }
        if (typesForSelect.length === 0 && !isFetchingTypesSelect) {
            dispatch(getTypesForSelectThunk());
        }
        if (enginesForSelect.length === 0 && !isFetchingEnginesSelect) {
            dispatch(getEnginesForSelectThunk());
        }
        if (transmissionsForSelect.length === 0 && !isFetchingTransmissionsSelect) {
            dispatch(getTransmissionsForSelectThunk());
        }
        setIsOpenCreateForm(true);
    };

    const handleOpenEditForm = async (car) => {
        try {
            const [availableBrands, availableTypes, availableEngines, availableTransmissions] = await Promise.all([
                brandsForSelect.length ? brandsForSelect : dispatch(getBrandsForSelectThunk()).unwrap(),
                typesForSelect.length ? typesForSelect : dispatch(getTypesForSelectThunk()).unwrap(),
                enginesForSelect.length ? enginesForSelect : dispatch(getEnginesForSelectThunk()).unwrap(),
                transmissionsForSelect.length
                    ? transmissionsForSelect
                    : dispatch(getTransmissionsForSelectThunk()).unwrap(),
            ]);

            setSelectedCar({
                ...car,
                brandId: car.brandId ?? availableBrands.find((item) => item.title === car.brand)?.id ?? '',
                typeId: car.typeId ?? availableTypes.find((item) => item.title === car.type)?.id ?? '',
                engineId: car.engineId ?? availableEngines.find((item) => item.title === car.engine)?.id ?? '',
                transmissionId:
                    car.transmissionId ??
                    availableTransmissions.find((item) => item.title === car.transmission)?.id ??
                    '',
            });
            setIsOpenEditForm(true);
        } catch (error) {
            const message = typeof error === 'string' ? error : error?.message || error?.error;
            toast.error(typeof message === 'string' ? message : 'Failed to load car options');
        }
    };

    useEffect(() => {
        const timerId = setTimeout(() => {
            getCars(page, CARS_PER_PAGE, model, brand, type, engine, transmission);
        }, 300);
        return () => clearTimeout(timerId);
    }, [dispatch, page, model, brand, type, engine, transmission]);

    const pageCount = Math.max(1, Math.ceil(total / CARS_PER_PAGE));

    useEffect(() => {
        if (page > pageCount) {
            setPage(pageCount);
        }
    }, [page, pageCount]);

    const handleDelete = async (car) => {
        if (window.confirm(`Delete ${car.brand} ${car.model}`)) {
            setPendingCarId(car.id);
            try {
                await API.deleteCar(car.id);
                await getCars(page, CARS_PER_PAGE, model, brand, type, engine, transmission);
                toast.success('The car deleted successfully');
            } catch (error) {
                toast.error(error.response.data);
            } finally {
                setPendingCarId(null);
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
                    Cars
                </Typography>
                <Button
                    variant="contained"
                    onClick={handleOpenCreateForm}
                >
                    Create car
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
                            onClick={() => getTypes(page, TYPES_PER_PAGE, title)}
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
                <Paper
                    variant="outlined"
                    sx={{
                        p: 2,
                        width: { xs: '100%', md: 240 },
                        flexShrink: 0,
                        borderRadius: 1,
                    }}
                >
                    <Typography
                        variant="subtitle1"
                        sx={{ mb: 2, fontWeight: 700 }}
                    >
                        Filters
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <TextField
                            label="Brand"
                            variant="outlined"
                            size="small"
                            fullWidth
                            value={brand}
                            onChange={(event) => {
                                dispatch(setCarBrand(event.target.value));
                                setPage(1);
                            }}
                        />
                        <TextField
                            label="Model"
                            variant="outlined"
                            size="small"
                            fullWidth
                            value={model}
                            onChange={(event) => {
                                dispatch(setCarModel(event.target.value));
                                setPage(1);
                            }}
                        />
                        <TextField
                            label="Type"
                            variant="outlined"
                            size="small"
                            fullWidth
                            value={type}
                            onChange={(event) => {
                                dispatch(setCarType(event.target.value));
                                setPage(1);
                            }}
                        />
                        <TextField
                            label="Engine"
                            variant="outlined"
                            size="small"
                            fullWidth
                            value={engine}
                            onChange={(event) => {
                                dispatch(setCarEngine(event.target.value));
                                setPage(1);
                            }}
                        />
                        <TextField
                            label="Transmission"
                            variant="outlined"
                            size="small"
                            fullWidth
                            value={transmission}
                            onChange={(event) => {
                                dispatch(setCarTransmission(event.target.value));
                                setPage(1);
                            }}
                        />
                    </Box>
                </Paper>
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
                        <TableContainer
                            component={Paper}
                            variant="outlined"
                            sx={{ borderRadius: 1 }}
                        >
                            <Table
                                sx={{ minWidth: 720 }}
                                aria-label="Loading cars"
                            >
                                <TableHead>
                                    <TableRow
                                        sx={{
                                            bgcolor: '#f3f5f7',
                                            '& .MuiTableCell-root': { textAlign: 'center', fontWeight: 700 },
                                        }}
                                    >
                                        <TableCell>Id</TableCell>
                                        <TableCell>Image</TableCell>
                                        <TableCell>Brand</TableCell>
                                        <TableCell>Model</TableCell>
                                        <TableCell>Color</TableCell>
                                        <TableCell>Type</TableCell>
                                        <TableCell>Engine</TableCell>
                                        <TableCell>Transmission</TableCell>
                                        <TableCell>Created At</TableCell>
                                        <TableCell>Updated At</TableCell>
                                        <TableCell align="right">Delete</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {[...Array(CARS_PER_PAGE)].map((_, rowIndex) => (
                                        <TableRow key={`car-skeleton-row-${rowIndex}`}>
                                            <TableCell>
                                                <Skeleton
                                                    variant="text"
                                                    width={40}
                                                    sx={{ mx: 'auto' }}
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <Skeleton
                                                    variant="rounded"
                                                    width={96}
                                                    height={56}
                                                    sx={{ mx: 'auto' }}
                                                />
                                            </TableCell>
                                            {[...Array(8)].map((__, cellIndex) => (
                                                <TableCell key={`car-skeleton-text-${rowIndex}-${cellIndex}`}>
                                                    <Skeleton
                                                        variant="text"
                                                        width="80%"
                                                        sx={{ mx: 'auto' }}
                                                    />
                                                </TableCell>
                                            ))}
                                            <TableCell align="right">
                                                <Skeleton
                                                    variant="rounded"
                                                    width={36}
                                                    height={36}
                                                    sx={{ ml: 'auto' }}
                                                />
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    ) : cars.length === 0 && !error ? (
                        <NotFound
                            heading={'No cars found'}
                            text={'Try changing the search query or create a new car.'}
                        />
                    ) : cars.length === 0 ? null : (
                        <TableContainer
                            component={Paper}
                            variant="outlined"
                            sx={{ borderRadius: 1 }}
                        >
                            <Table
                                sx={{ minWidth: 720 }}
                                aria-label="Cars"
                            >
                                <TableHead>
                                    <TableRow
                                        sx={{
                                            bgcolor: '#f3f5f7',
                                            '& .MuiTableCell-root': { textAlign: 'center', fontWeight: 700 },
                                        }}
                                    >
                                        <TableCell>Id</TableCell>
                                        <TableCell>Image</TableCell>
                                        <TableCell>Brand</TableCell>
                                        <TableCell>Model</TableCell>
                                        <TableCell>Color</TableCell>
                                        <TableCell>Type</TableCell>
                                        <TableCell>Engine</TableCell>
                                        <TableCell>Transmission</TableCell>
                                        <TableCell>Created At</TableCell>
                                        <TableCell>Updated At</TableCell>
                                        <TableCell align="right">Delete</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody sx={{ '& .MuiTableCell-root': { textAlign: 'center' } }}>
                                    {cars.map((car) => (
                                        <TableRow
                                            key={car.id}
                                            hover
                                            onClick={() => handleOpenEditForm(car)}
                                            sx={{ cursor: 'pointer' }}
                                        >
                                            <TableCell>{car.id}</TableCell>
                                            <TableCell sx={{ display: 'flex', justifyContent: 'center' }}>
                                                {car.image && (
                                                    <Box
                                                        component="img"
                                                        src={`${baseUrlStatic}/cars/${car.image}`}
                                                        alt={car.title}
                                                        loading="lazy"
                                                        sx={{
                                                            display: 'block',
                                                            width: 96,
                                                            height: 56,
                                                            objectFit: 'contain',
                                                        }}
                                                    />
                                                )}
                                            </TableCell>
                                            <TableCell>{car.brand}</TableCell>
                                            <TableCell>{car.model}</TableCell>
                                            <TableCell>{car.color}</TableCell>
                                            <TableCell>{car.type}</TableCell>
                                            <TableCell>{car.engine}</TableCell>
                                            <TableCell>{car.transmission}</TableCell>
                                            <TableCell>{car.createdAt}</TableCell>
                                            <TableCell>{car.updatedAt}</TableCell>
                                            <TableCell
                                                align="right"
                                                sx={{ whiteSpace: 'nowrap' }}
                                            >
                                                <Tooltip title="Delete car">
                                                    <span>
                                                        <IconButton
                                                            color="error"
                                                            aria-label={`Delete ${car.brand} ${car.model}`}
                                                            disabled={pendingCarId === car.id}
                                                            onClick={(event) => {
                                                                event.stopPropagation();
                                                                handleDelete(car);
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
                    {total > CARS_PER_PAGE && (
                        <CustomPagination
                            pageCount={pageCount}
                            page={page}
                            setPage={setPage}
                            isFetching={isFetching}
                            aria_label={'Cars pagination'}
                        />
                    )}
                </Box>
            </Box>
            {isOpenCreateForm && (
                <CreateCarForm
                    brands={brandsForSelect}
                    types={typesForSelect}
                    isLoadingBrands={isFetchingBrandsSelect}
                    isLoadingTypes={isFetchingTypesSelect}
                    engines={enginesForSelect}
                    isLoadingEngines={isFetchingEnginesSelect}
                    transmissions={transmissionsForSelect}
                    isLoadingTransmissions={isFetchingTransmissionsSelect}
                    onClose={() => {
                        setIsOpenCreateForm(false);
                        getCars(page, CARS_PER_PAGE, model, brand, type, engine, transmission);
                    }}
                />
            )}
            {isOpenEditForm && (
                <EditCarForm
                    brands={brandsForSelect}
                    types={typesForSelect}
                    isLoadingBrands={isFetchingBrandsSelect}
                    isLoadingTypes={isFetchingTypesSelect}
                    engines={enginesForSelect}
                    isLoadingEngines={isFetchingEnginesSelect}
                    transmissions={transmissionsForSelect}
                    isLoadingTransmissions={isFetchingTransmissionsSelect}
                    values={selectedCar}
                    onUpdated={() => {
                        getCars(page, CARS_PER_PAGE, model, brand, type, engine, transmission);
                    }}
                    onClose={() => {
                        setIsOpenEditForm(false);
                        setSelectedCar(null);
                    }}
                />
            )}
        </Box>
    );
}

export default CarsAdminPage;
