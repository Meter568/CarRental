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
import { getTransmissionsThunk, setTransmissionTitle } from '../../../entities/transmissions';
import { CustomPagination } from '../../../shared/ui/CustomPagination';
import { NotFound } from '../../../shared/ui/NotFound';
import { CreateTransmissionForm } from '../../../features/create-transmission';
import { EditTransmissionForm } from '../../../features/edit-transmission';

const TRANSMISSIONS_PER_PAGE = 5;

function TransmissionsPage() {
    const dispatch = useDispatch();
    const { transmissions, total, isFetching, error, title } = useSelector((state) => state.transmissionsData);

    const [page, setPage] = useState(1);

    const [pendingTransmissionId, setPendingTransmissionId] = useState(null);

    const [isOpenCreateForm, setIsOpenCreateForm] = useState(false);
    const [isOpenEditForm, setIsOpenEditForm] = useState(false);

    const getTransmissions = (page, result, title) => dispatch(getTransmissionsThunk({ page, result, title }));

    const [selectedTransmission, setSelectedTransmission] = useState(null);

    useEffect(() => {
        const timerId = setTimeout(() => {
            getTransmissions(page, TRANSMISSIONS_PER_PAGE, title);
        }, 300);
        return () => clearTimeout(timerId);
    }, [dispatch, page, title]);

    const pageCount = Math.max(1, Math.ceil(total / TRANSMISSIONS_PER_PAGE));

    useEffect(() => {
        if (page > pageCount) {
            setPage(pageCount);
        }
    }, [page, pageCount]);

    const handleDelete = async (transmission) => {
        if (window.confirm(`Delete ${transmission.title}`)) {
            setPendingTransmissionId(transmission.id);
            try {
                await API.deleteTransmission(transmission.id);
                await getTransmissions(page, TRANSMISSIONS_PER_PAGE, title);
                toast.success('The transmission deleted successfully');
            } catch (error) {
                toast.error(error.response.data);
            } finally {
                setPendingTransmissionId(null);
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
                    Transmissions
                </Typography>
                <Button
                    variant="contained"
                    onClick={() => setIsOpenCreateForm(true)}
                >
                    Create transmission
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
                            onClick={() => getTransmissions(page, ENGINES_PER_PAGE, title)}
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
                                dispatch(setTransmissionTitle(event.target.value));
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
                                    {[...Array(TRANSMISSIONS_PER_PAGE)].map((_, rowIndex) => (
                                        <TableRow key={`transmission-skeleton-row-${rowIndex}`}>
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
                    ) : transmissions.length === 0 && !error ? (
                        <NotFound
                            heading={'No transmissions found'}
                            text={'Try changing the search query or create a new transmission.'}
                        />
                    ) : transmissions.length === 0 ? null : (
                        <TableContainer
                            component={Paper}
                            variant="outlined"
                            sx={{ borderRadius: 1 }}
                        >
                            <Table
                                sx={{ minWidth: 720 }}
                                aria-label="Transmissions"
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
                                    {transmissions.map((transmission) => (
                                        <TableRow
                                            key={transmission.id}
                                            hover
                                            onClick={() => {
                                                setSelectedTransmission(transmission);
                                                setIsOpenEditForm(true);
                                            }}
                                            sx={{ cursor: 'pointer' }}
                                        >
                                            <TableCell>{transmission.id}</TableCell>
                                            <TableCell>{transmission.title}</TableCell>
                                            <TableCell>{transmission.createdAt}</TableCell>
                                            <TableCell>{transmission.updatedAt}</TableCell>
                                            <TableCell
                                                align="right"
                                                sx={{ whiteSpace: 'nowrap' }}
                                            >
                                                <Tooltip title="Delete transmission">
                                                    <span>
                                                        <IconButton
                                                            color="error"
                                                            aria-label={`Delete ${transmission.title}`}
                                                            disabled={pendingTransmissionId === transmission.id}
                                                            onClick={(event) => {
                                                                event.stopPropagation();
                                                                handleDelete(transmission);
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
                    {total > TRANSMISSIONS_PER_PAGE && (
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
                <CreateTransmissionForm
                    onClose={() => {
                        setIsOpenCreateForm(false);
                        getTransmissions(page, TRANSMISSIONS_PER_PAGE, title);
                    }}
                />
            )}
            {isOpenEditForm && (
                <EditTransmissionForm
                    values={selectedTransmission}
                    onUpdated={() => {
                        getTransmissions(page, TRANSMISSIONS_PER_PAGE, title);
                    }}
                    onClose={() => {
                        setIsOpenEditForm(false);
                        setSelectedTransmission(null);
                    }}
                />
            )}
        </Box>
    );
}

export default TransmissionsPage;
