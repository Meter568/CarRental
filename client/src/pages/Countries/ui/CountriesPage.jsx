import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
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
import { getCountriesThunk, setCountryTitle } from '../../../entities/countries';
import { NotFound } from '../../../shared/ui/NotFound';
import { CustomPagination } from '../../../shared/ui/CustomPagination';
import { CreateCountryForm } from '../../../features/create-country';
import { EditCountryForm } from '../../../features/edit-country';

const COUNTRIES_PER_PAGE = 5;

function CountriesPage() {
    const dispatch = useDispatch();
    const { countries, total, isFetching, error, title } = useSelector((state) => state.countriesData);

    const [page, setPage] = useState(1);

    const [pendingCountryId, setPendingCountryId] = useState(null);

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

    const handleDelete = async (country) => {
        if (window.confirm(`Delete ${country.title}?`)) {
            setPendingCountryId(country.id);
            try {
                await API.deleteCountry(country.id);
                await getCountries(page, COUNTRIES_PER_PAGE, title);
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
                            label="Title"
                            variant="outlined"
                            size="small"
                            fullWidth
                            value={title}
                            onChange={(event) => {
                                dispatch(setCountryTitle(event.target.value));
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
                            text={'Try changing the search query or create a new country.'}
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
                        getCountries(page, COUNTRIES_PER_PAGE, title);
                    }}
                />
            )}
            {isOpenEditForm && (
                <EditCountryForm
                    values={selectedCountry}
                    onUpdated={() => {
                        getCountries(page, COUNTRIES_PER_PAGE, title);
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
