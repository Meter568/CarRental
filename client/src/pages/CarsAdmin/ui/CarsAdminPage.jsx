import { useDispatch, useSelector } from 'react-redux';
import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Alert, Box, Button, Typography } from '@mui/material';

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
import { CreateCarForm } from '../../../features/create-car';
import { getBrandsForSelectThunk } from '../../../entities/brands';
import { getTypesForSelectThunk } from '../../../entities/typesAdmin';
import { getEnginesForSelectThunk } from '../../../entities/engines';
import { getTransmissionsForSelectThunk } from '../../../entities/transmissions';
import { EditCarForm } from '../../../features/edit-car';
import CarsAdminFilter from './CarsAdminFilter';
import SkeletonCarsTableLoading from './SkeletonCarsTableLoading';
import CarsAdminTable from './CarsAdminTable';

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

    const [isOpenCreateForm, setIsOpenCreateForm] = useState(false);
    const [isOpenEditForm, setIsOpenEditForm] = useState(false);

    const [selectedCar, setSelectedCar] = useState(null);

    const pageCount = Math.max(1, Math.ceil(total / CARS_PER_PAGE));
    const currentPage = Math.min(page, pageCount);

    const getCars = useCallback(
        (pageNumber, result, model, brand, type, engine, transmission) =>
            dispatch(getCarsAdminThunk({ page: pageNumber, result, model, brand, type, engine, transmission })),
        [dispatch],
    );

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
            getCars(currentPage, CARS_PER_PAGE, model, brand, type, engine, transmission);
        }, 300);
        return () => clearTimeout(timerId);
    }, [getCars, currentPage, model, brand, type, engine, transmission]);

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
                            onClick={() =>
                                getCars(currentPage, CARS_PER_PAGE, model, brand, type, engine, transmission)
                            }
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
                <CarsAdminFilter
                    brand={brand}
                    model={model}
                    type={type}
                    engine={engine}
                    transmission={transmission}
                    handleBrandChange={(event) => {
                        dispatch(setCarBrand(event.target.value));
                        setPage(1);
                    }}
                    handleModelChange={(event) => {
                        dispatch(setCarModel(event.target.value));
                        setPage(1);
                    }}
                    handleTypeChange={(event) => {
                        dispatch(setCarType(event.target.value));
                        setPage(1);
                    }}
                    handleEngineChange={(event) => {
                        dispatch(setCarEngine(event.target.value));
                        setPage(1);
                    }}
                    handleTransmissionChange={(event) => {
                        dispatch(setCarTransmission(event.target.value));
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
                        <SkeletonCarsTableLoading count={CARS_PER_PAGE} />
                    ) : cars.length === 0 && !error ? (
                        <NotFound
                            heading={'No cars found'}
                            text={'Try changing the search query or create a new car.'}
                        />
                    ) : cars.length === 0 ? null : (
                        <CarsAdminTable
                            cars={cars}
                            handleOpenEditForm={handleOpenEditForm}
                            handleUpdated={() => {
                                getCars(currentPage, CARS_PER_PAGE, model, brand, type, engine, transmission);
                            }}
                        />
                    )}
                    {total > CARS_PER_PAGE && (
                        <CustomPagination
                            pageCount={pageCount}
                            page={currentPage}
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
                        getCars(currentPage, CARS_PER_PAGE, model, brand, type, engine, transmission);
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
                        getCars(currentPage, CARS_PER_PAGE, model, brand, type, engine, transmission);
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
