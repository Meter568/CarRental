import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Box, Button, Typography } from '@mui/material';

import { getCountriesThunk, setCountryTitle } from '../../../entities/countries';
import { NotFound } from '../../../shared/ui/NotFound';
import { CustomPagination } from '../../../shared/ui/CustomPagination';
import { CreateCountryForm } from '../../../features/create-country';
import { EditCountryForm } from '../../../features/edit-country';
import CountriesFilter from './CountriesFilter';
import SkeletonCountriesTableLoading from './SkeletonCountriesTableLoading';
import CountriesTable from './CountriesTable';

const COUNTRIES_PER_PAGE = 5;

function CountriesPage() {
    const dispatch = useDispatch();
    const { countries, total, isFetching, error, title } = useSelector((state) => state.countriesData);

    const [page, setPage] = useState(1);

    const [isOpenCreateForm, setIsOpenCreateForm] = useState(false);
    const [isOpenEditForm, setIsOpenEditForm] = useState(false);

    const [selectedCountry, setSelectedCountry] = useState(null);

    const pageCount = Math.max(1, Math.ceil(total / COUNTRIES_PER_PAGE));
    const currentPage = Math.min(page, pageCount);

    const getCountries = useCallback(
        (pageNumber, result, title) => dispatch(getCountriesThunk({ page: pageNumber, result, title })),
        [dispatch],
    );

    useEffect(() => {
        const timerId = setTimeout(() => getCountries(currentPage, COUNTRIES_PER_PAGE, title), 300);
        return () => clearTimeout(timerId);
    }, [currentPage, title, getCountries]);

    return (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography
                    variant="h5"
                    component="h5"
                >
                    Countries
                </Typography>
                <Button
                    variant="contained"
                    onClick={() => setIsOpenCreateForm(true)}
                >
                    Create country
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
                            onClick={() => getCountries(currentPage, COUNTRIES_PER_PAGE, title)}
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
                <CountriesFilter
                    title={title}
                    handleTitleChange={(event) => {
                        dispatch(setCountryTitle(event.target.value));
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
                        <SkeletonCountriesTableLoading count={COUNTRIES_PER_PAGE} />
                    ) : countries.length === 0 && !error ? (
                        <NotFound
                            heading={'No countries found'}
                            text={'Try changing the search query or create a new country.'}
                        />
                    ) : countries.length === 0 ? null : (
                        <CountriesTable
                            countries={countries}
                            setSelectedCountry={setSelectedCountry}
                            setIsOpenEditForm={setIsOpenEditForm}
                            handleUpdated={() => {
                                getCountries(currentPage, COUNTRIES_PER_PAGE, title);
                            }}
                        />
                    )}
                    {total > COUNTRIES_PER_PAGE && (
                        <CustomPagination
                            pageCount={pageCount}
                            page={currentPage}
                            setPage={setPage}
                            isFetching={isFetching}
                            aria_label={'Countries pagination'}
                        />
                    )}
                </Box>
            </Box>
            {isOpenCreateForm && (
                <CreateCountryForm
                    onClose={() => {
                        setIsOpenCreateForm(false);
                        getCountries(currentPage, COUNTRIES_PER_PAGE, title);
                    }}
                />
            )}
            {isOpenEditForm && (
                <EditCountryForm
                    values={selectedCountry}
                    onUpdated={() => {
                        getCountries(currentPage, COUNTRIES_PER_PAGE, title);
                    }}
                    onClose={() => {
                        setIsOpenEditForm(false);
                        setSelectedCountry(null);
                    }}
                />
            )}
        </Box>
    );
}

export default CountriesPage;
