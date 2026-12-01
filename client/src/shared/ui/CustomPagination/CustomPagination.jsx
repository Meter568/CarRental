import { Box, Pagination } from '@mui/material';

function CustomPagination({ pageCount, page, setPage, isFetching, aria_label }) {
    return (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
            <Pagination
                count={pageCount}
                page={page}
                onChange={(_, value) => setPage(value)}
                disabled={isFetching}
                aria-label={aria_label}
            />
        </Box>
    );
}

export default CustomPagination;
