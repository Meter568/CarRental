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
import { getTypesAdminThunk, setTypeTitle } from '../../../entities/typesAdmin';
import { CustomPagination } from '../../../shared/ui/CustomPagination';
import { CreateTypeForm } from '../../../features/create-type';
import { EditTypeForm } from '../../../features/edit-type';
import { NotFound } from '../../../shared/ui/NotFound';
import { baseUrlStatic } from '../../../shared/config';

const TYPES_PER_PAGE = 5;

function TypesPage() {
    const dispatch = useDispatch();
    const { types, total, isFetching, error, title } = useSelector((state) => state.typesAdminData);

    const [page, setPage] = useState(1);

    const [pendingTypeId, setPendingTypeId] = useState(null);

    const [isOpenCreateForm, setIsOpenCreateForm] = useState(false);
    const [isOpenEditForm, setIsOpenEditForm] = useState(false);

    const getTypes = (page, result, title) => dispatch(getTypesAdminThunk({ page, result, title }));

    const [selectedType, setSelectedType] = useState(null);

    useEffect(() => {
        const timerId = setTimeout(() => {
            getTypes(page, TYPES_PER_PAGE, title);
        }, 300);
        return () => clearTimeout(timerId);
    }, [dispatch, page, title]);

    const pageCount = Math.max(1, Math.ceil(total / TYPES_PER_PAGE));

    useEffect(() => {
        if (page > pageCount) {
            setPage(pageCount);
        }
    }, [page, pageCount]);

    const handleDelete = async (type) => {
        if (window.confirm(`Delete ${type.title}`)) {
            setPendingTypeId(type.id);
            try {
                await API.deleteType(type.id);
                await getTypes(page, TYPES_PER_PAGE, title);
                toast.success('The type deleted successfully');
            } catch (error) {
                toast.error(error.response.data);
            } finally {
                setPendingTypeId(null);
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
                    Types
                </Typography>
                <Button
                    variant="contained"
                    onClick={() => setIsOpenCreateForm(true)}
                >
                    Create type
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
                            label="Title"
                            variant="outlined"
                            size="small"
                            fullWidth
                            value={title}
                            onChange={(event) => {
                                dispatch(setTypeTitle(event.target.value));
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
                                        <TableCell>Image</TableCell>
                                        <TableCell>Title</TableCell>
                                        <TableCell>Created At</TableCell>
                                        <TableCell>Updated At</TableCell>
                                        <TableCell align="right">Delete</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {[...Array(TYPES_PER_PAGE)].map((_, rowIndex) => (
                                        <TableRow key={`type-skeleton-row-${rowIndex}`}>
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
                    ) : types.length === 0 && !error ? (
                        <NotFound
                            heading={'No types found'}
                            text={'Try changing the search query or create a new type.'}
                        />
                    ) : types.length === 0 ? null : (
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
                                        <TableCell>Image</TableCell>
                                        <TableCell>Title</TableCell>
                                        <TableCell>Created At</TableCell>
                                        <TableCell>Updated At</TableCell>
                                        <TableCell align="right">Delete</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody sx={{ '& .MuiTableCell-root': { textAlign: 'center' } }}>
                                    {types.map((type) => (
                                        <TableRow
                                            key={type.id}
                                            hover
                                            onClick={() => {
                                                setSelectedType(type);
                                                setIsOpenEditForm(true);
                                            }}
                                            sx={{ cursor: 'pointer' }}
                                        >
                                            <TableCell>{type.id}</TableCell>
                                            <TableCell sx={{ display: 'flex', justifyContent: 'center' }}>
                                                {type.image && (
                                                    <Box
                                                        component="img"
                                                        src={`${baseUrlStatic}/types/${type.image}`}
                                                        alt={type.title}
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
                                            <TableCell>{type.title}</TableCell>
                                            <TableCell>{type.createdAt}</TableCell>
                                            <TableCell>{type.updatedAt}</TableCell>
                                            <TableCell
                                                align="right"
                                                sx={{ whiteSpace: 'nowrap' }}
                                            >
                                                <Tooltip title="Delete type">
                                                    <span>
                                                        <IconButton
                                                            color="error"
                                                            aria-label={`Delete ${type.title}`}
                                                            disabled={pendingTypeId === type.id}
                                                            onClick={(event) => {
                                                                event.stopPropagation();
                                                                handleDelete(type);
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
                    {total > TYPES_PER_PAGE && (
                        <CustomPagination
                            pageCount={pageCount}
                            page={page}
                            setPage={setPage}
                            isFetching={isFetching}
                            aria_label={'Transmissions pagination'}
                        />
                    )}
                </Box>
            </Box>
            {isOpenCreateForm && (
                <CreateTypeForm
                    onClose={() => {
                        setIsOpenCreateForm(false);
                        getTypes(page, TYPES_PER_PAGE, title);
                    }}
                />
            )}
            {isOpenEditForm && (
                <EditTypeForm
                    values={selectedType}
                    onUpdated={() => {
                        getTypes(page, TYPES_PER_PAGE, title);
                    }}
                    onClose={() => {
                        setIsOpenEditForm(false);
                        setSelectedType(null);
                    }}
                />
            )}
        </Box>
    );
}

export default TypesPage;
