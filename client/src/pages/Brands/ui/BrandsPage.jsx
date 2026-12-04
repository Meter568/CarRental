import { useEffect, useState } from 'react';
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
import { getBrandsThunk, setBrandCountry, setBrandTitle } from '../../../entities/brands';
import { getCountriesForSelectThunk } from '../../../entities/countries';
import { NotFound } from '../../../shared/ui/NotFound';
import { CustomPagination } from '../../../shared/ui/CustomPagination';
import { CreateBrandForm } from '../../../features/create-brand';
import { EditBrandForm } from '../../../features/edit-brand';

const BRANDS_PER_PAGE = 5;

function BrandsPage() {
    const dispatch = useDispatch();
    const { brands, total, isFetching, error, title, country } = useSelector((state) => state.brandsData);
    const { countriesForSelect, isFetchingSelect } = useSelector((state) => state.countriesData);

    const [page, setPage] = useState(1);

    const [pendingBrandId, setPendingBrandId] = useState(null);

    const [isOpenCreateForm, setIsOpenCreateForm] = useState(false);
    const [isOpenEditForm, setIsOpenEditForm] = useState(false);

    const [selectedBrand, setSelectedBrand] = useState(null);

    const getBrands = (page, result, title, country) => dispatch(getBrandsThunk({ page, result, title, country }));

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
            getBrands(page, BRANDS_PER_PAGE, title, country);
        }, 300);

        return () => clearTimeout(timerId);
    }, [dispatch, page, title, country]);

    const pageCount = Math.max(1, Math.ceil(total / BRANDS_PER_PAGE));

    useEffect(() => {
        if (page > pageCount) {
            setPage(pageCount);
        }
    }, [page, pageCount]);

    const handleDelete = async (brand) => {
        if (window.confirm(`Delete ${brand.title}`)) {
            setPendingBrandId(brand.id);
            try {
                await API.deleteBrand(brand.id);
                await getBrands(page, BRANDS_PER_PAGE, title, country);
                toast.success('The brand deleted successfully');
            } catch (error) {
                toast.error(error.response.data);
            } finally {
                setPendingBrandId(null);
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
                            onClick={() => getBrands(page, BRANDS_PER_PAGE, title, country)}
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
                                dispatch(setBrandTitle(event.target.value));
                                setPage(1);
                            }}
                        />
                        <TextField
                            label="Country"
                            variant="outlined"
                            size="small"
                            fullWidth
                            value={country}
                            onChange={(event) => {
                                dispatch(setBrandCountry(event.target.value));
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
                            sx={{
                                width: '100%',
                                maxWidth: '100%',
                                overflowX: 'auto',
                                WebkitOverflowScrolling: 'touch',
                                borderRadius: 1,
                            }}
                        >
                            <Table
                                sx={{ minWidth: 720 }}
                                aria-label="Loading brands"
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
                                        <TableCell>Country</TableCell>
                                        <TableCell>Created At</TableCell>
                                        <TableCell>Updated At</TableCell>
                                        <TableCell align="right">Delete</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {[...Array(BRANDS_PER_PAGE)].map((_, rowIndex) => (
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
                    ) : brands.length === 0 && !error ? (
                        <NotFound
                            heading={'No brands found'}
                            text={'Try changing the search query or create a new brand.'}
                        />
                    ) : brands.length === 0 ? null : (
                        <TableContainer
                            component={Paper}
                            variant="outlined"
                            sx={{
                                width: '100%',
                                maxWidth: '100%',
                                overflowX: 'auto',
                                WebkitOverflowScrolling: 'touch',
                                borderRadius: 1,
                            }}
                        >
                            <Table
                                sx={{ minWidth: 720 }}
                                aria-label="Brands"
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
                                        <TableCell>Country</TableCell>
                                        <TableCell>Created At</TableCell>
                                        <TableCell>Updated At</TableCell>
                                        <TableCell align="right">Delete</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody sx={{ '& .MuiTableCell-root': { textAlign: 'center' } }}>
                                    {brands.map((brand) => (
                                        <TableRow
                                            key={brand.id}
                                            hover
                                            sx={{ cursor: 'pointer' }}
                                            onClick={() => handleOpenEditForm(brand)}
                                        >
                                            <TableCell>{brand.id}</TableCell>
                                            <TableCell>{brand.title}</TableCell>
                                            <TableCell>{brand.country}</TableCell>
                                            <TableCell>{brand.createdAt}</TableCell>
                                            <TableCell>{brand.updatedAt}</TableCell>
                                            <TableCell
                                                align="right"
                                                sx={{ whiteSpace: 'nowrap' }}
                                            >
                                                <Tooltip title="Delete brand">
                                                    <span>
                                                        <IconButton
                                                            color="error"
                                                            aria-label={`Delete ${brand.title}`}
                                                            disabled={pendingBrandId === brand.id}
                                                            onClick={(event) => {
                                                                event.stopPropagation();
                                                                handleDelete(brand);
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
                    {total > BRANDS_PER_PAGE && (
                        <CustomPagination
                            pageCount={pageCount}
                            page={page}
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
                        getBrands(page, BRANDS_PER_PAGE, title, country);
                    }}
                />
            )}
            {isOpenEditForm && (
                <EditBrandForm
                    values={selectedBrand}
                    countries={countriesForSelect}
                    isLoadingCountries={isFetchingSelect}
                    onUpdated={() => {
                        getBrands(page, BRANDS_PER_PAGE, title, country);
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
