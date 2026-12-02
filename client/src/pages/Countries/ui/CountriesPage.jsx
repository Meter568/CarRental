import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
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
    Tooltip,
    Typography,
} from '@mui/material';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

import * as API from '../../../shared/api';
import { getCountriesThunk } from '../../../entities/countries/model/countrySlice';
import { NotFound } from '../../../shared/ui/NotFound';
import { CustomPagination } from '../../../shared/ui/CustomPagination';
import CreateCountryForm from '../../../features/create-country/ui/CreateCountryForm';
import EditCountryForm from '../../../features/edit-country/ui/EditCountryForm';
import toast from 'react-hot-toast';

const COUNTRIES_PER_PAGE = 5;

function CountriesPage() {
    const dispatch = useDispatch();
    const { countries, total, isFetching, error } = useSelector((state) => state.countriesData);

    const [page, setPage] = useState(1);

    const [pendingCountryId, setPendingCountryId] = useState(null);

    const [isOpenCreateForm, setIsOpenCreateForm] = useState(false);
    const [isOpenEditForm, setIsOpenEditForm] = useState(false);

    const [selectedCountry, setSelectedCountry] = useState(null);

    useEffect(() => {
        dispatch(getCountriesThunk({ page, result: COUNTRIES_PER_PAGE }));
    }, [dispatch, page]);

    const pageCount = Math.max(1, Math.ceil(total / COUNTRIES_PER_PAGE));

    useEffect(() => {
        if (page > pageCount) {
            setPage(pageCount);
        }
    }, [page, pageCount]);

    const handleDelete = async (country) => {
        if (window.confirm(`Delete ${country.title}?`)) {
            setPendingCountryId(country.id);
            try {
                await API.deleteCountry(country.id);
                await dispatch(getCountriesThunk({ page, result: COUNTRIES_PER_PAGE }));
                toast.success('The country deleted successfully');
            } catch (error) {
                toast.error(error.response.data);
            } finally {
                setPendingCountryId(null);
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
                            onClick={() => dispatch(getCountriesThunk({ page, result: COUNTRIES_PER_PAGE }))}
                        >
                            Retry
                        </Button>
                    }
                >
                    {error}
                </Alert>
            )}
            {isFetching ? (
                <TableContainer
                    component={Paper}
                    variant="outlined"
                    sx={{ borderRadius: 1 }}
                >
                    <Table
                        sx={{ minWidth: 720 }}
                        aria-label="Loading countries"
                    >
                        <TableHead>
                            <TableRow
                                sx={{
                                    bgcolor: '#f3f5f7',
                                    '& .MuiTableCell-root': { textAlign: 'center', fontWeight: 700 },
                                }}
                            >
                                <TableCell>Id</TableCell>
                                <TableCell>Title</TableCell>
                                <TableCell>Created At</TableCell>
                                <TableCell>Updated At</TableCell>
                                <TableCell align="right">Delete</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {[...Array(COUNTRIES_PER_PAGE)].map((_, rowIndex) => (
                                <TableRow key={`country-skeleton-row-${rowIndex}`}>
                                    <TableCell>
                                        <Skeleton
                                            variant="text"
                                            width={40}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Skeleton
                                            variant="text"
                                            width="70%"
                                            sx={{ mx: 'auto' }}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Skeleton
                                            variant="text"
                                            width="80%"
                                            sx={{ mx: 'auto' }}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Skeleton
                                            variant="text"
                                            width="80%"
                                            sx={{ mx: 'auto' }}
                                        />
                                    </TableCell>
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
            ) : countries.length === 0 && !error ? (
                <NotFound
                    heading={'No countries found'}
                    text={'Create a new country'}
                />
            ) : countries.length === 0 ? null : (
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
                                <TableCell>Title</TableCell>
                                <TableCell>Created At</TableCell>
                                <TableCell>Updated At</TableCell>
                                <TableCell align="right">Delete</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody sx={{ '& .MuiTableCell-root': { textAlign: 'center' } }}>
                            {countries.map((country) => (
                                <TableRow
                                    key={country.id}
                                    hover
                                    onClick={() => {
                                        setSelectedCountry(country);
                                        setIsOpenEditForm(true);
                                    }}
                                    sx={{ cursor: 'pointer' }}
                                >
                                    <TableCell>{country.id}</TableCell>
                                    <TableCell>{country.title}</TableCell>
                                    <TableCell>{country.createdAt}</TableCell>
                                    <TableCell>{country.updatedAt}</TableCell>
                                    <TableCell
                                        align="right"
                                        sx={{ whiteSpace: 'nowrap' }}
                                    >
                                        <Tooltip title="Delete country">
                                            <span>
                                                <IconButton
                                                    color="error"
                                                    aria-label={`Delete ${country.title}`}
                                                    disabled={pendingCountryId === country.id}
                                                    onClick={(event) => {
                                                        event.stopPropagation();
                                                        handleDelete(country);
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
            {total > COUNTRIES_PER_PAGE && (
                <CustomPagination
                    pageCount={pageCount}
                    page={page}
                    setPage={setPage}
                    isFetching={isFetching}
                    aria_label={'Countries pagination'}
                />
            )}
            {isOpenCreateForm && (
                <CreateCountryForm
                    onClose={() => {
                        setIsOpenCreateForm(false);
                        dispatch(getCountriesThunk({ page, result: COUNTRIES_PER_PAGE }));
                    }}
                />
            )}
            {isOpenEditForm && (
                <EditCountryForm
                    values={selectedCountry}
                    onUpdated={() => {
                        dispatch(getCountriesThunk({ page, result: COUNTRIES_PER_PAGE }));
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
