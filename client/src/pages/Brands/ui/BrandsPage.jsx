import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Box, Button, Typography } from '@mui/material';

import { getBrandsThunk, setBrandCountry, setBrandTitle } from '../../../entities/brands';
import { getCountriesForSelectThunk } from '../../../entities/countries';
import { NotFound } from '../../../shared/ui/NotFound';
import { CustomPagination } from '../../../shared/ui/CustomPagination';
import { CreateBrandForm } from '../../../features/create-brand';
import { EditBrandForm } from '../../../features/edit-brand';
import BrandsFilter from './BrandsFilter';
import SkeletonBrandsTableLoading from './SkeletonBrandsTableLoading';
import BrandsTable from './BrandsTable';

const BRANDS_PER_PAGE = 5;

function BrandsPage() {
    const dispatch = useDispatch();

    const { brands, total, isFetching, error, title, country } = useSelector((state) => state.brandsData);

    const { countriesForSelect, isFetchingSelect } = useSelector((state) => state.countriesData);

    const [page, setPage] = useState(1);

    const [isOpenCreateForm, setIsOpenCreateForm] = useState(false);
    const [isOpenEditForm, setIsOpenEditForm] = useState(false);

    const [selectedBrand, setSelectedBrand] = useState(null);

    const pageCount = Math.max(1, Math.ceil(total / BRANDS_PER_PAGE));
    const currentPage = Math.min(page, pageCount);

    const getBrands = useCallback(
        (pageNumber, result, title, country) => dispatch(getBrandsThunk({ page: pageNumber, result, title, country })),
        [dispatch],
    );

    const handleOpenCreateForm = () => {
        if (countriesForSelect.length === 0 && !isFetchingSelect) {
            dispatch(getCountriesForSelectThunk());
        }
        setIsOpenCreateForm(true);
    };

    const handleOpenEditForm = async (brand) => {
        let availableCountries = countriesForSelect;

        if (availableCountries.length === 0) {
            try {
                availableCountries = await dispatch(getCountriesForSelectThunk()).unwrap();
            } catch {
                availableCountries = [];
            }
        }

        setSelectedBrand(brand);
        setIsOpenEditForm(true);
    };

    useEffect(() => {
        const timerId = setTimeout(() => {
            getBrands(currentPage, BRANDS_PER_PAGE, title, country);
        }, 300);

        return () => clearTimeout(timerId);
    }, [getBrands, currentPage, title, country]);

    return (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography
                    variant="h5"
                    component="h5"
                >
                    Brands
                </Typography>
                <Button
                    variant="contained"
                    onClick={handleOpenCreateForm}
                >
                    Create brand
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
                            onClick={() => getBrands(currentPage, BRANDS_PER_PAGE, title, country)}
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
                <BrandsFilter
                    title={title}
                    country={country}
                    handleTitleChange={(event) => {
                        dispatch(setBrandTitle(event.target.value));
                        setPage(1);
                    }}
                    handleCountryChange={(event) => {
                        dispatch(setBrandCountry(event.target.value));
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
                        <SkeletonBrandsTableLoading count={BRANDS_PER_PAGE} />
                    ) : brands.length === 0 && !error ? (
                        <NotFound
                            heading={'No brands found'}
                            text={'Try changing the search query or create a new brand.'}
                        />
                    ) : brands.length === 0 ? null : (
                        <BrandsTable
                            brands={brands}
                            handleOpenEditForm={handleOpenEditForm}
                            handleUpdated={() => {
                                getBrands(currentPage, BRANDS_PER_PAGE, title, country);
                            }}
                        />
                    )}
                    {total > BRANDS_PER_PAGE && (
                        <CustomPagination
                            pageCount={pageCount}
                            page={currentPage}
                            setPage={setPage}
                            isFetching={isFetching}
                            aria_label={'Brands pagination'}
                        />
                    )}
                </Box>
            </Box>
            {isOpenCreateForm && (
                <CreateBrandForm
                    countries={countriesForSelect}
                    isLoadingCountries={isFetchingSelect}
                    onClose={() => {
                        setIsOpenCreateForm(false);
                        getBrands(currentPage, BRANDS_PER_PAGE, title, country);
                    }}
                />
            )}
            {isOpenEditForm && (
                <EditBrandForm
                    values={selectedBrand}
                    countries={countriesForSelect}
                    isLoadingCountries={isFetchingSelect}
                    onUpdated={() => {
                        getBrands(currentPage, BRANDS_PER_PAGE, title, country);
                    }}
                    onClose={() => {
                        setIsOpenEditForm(false);
                        setSelectedBrand(null);
                    }}
                />
            )}
        </Box>
    );
}

export default BrandsPage;
