import { Box, Typography } from '@mui/material';

import SkeletonLoading from './SkeletonLoading';
import { CarCard } from '../../../entities/cars';
import { CustomPagination } from '../../../shared/ui/CustomPagination';

function CarsResults({ cars, isFetching, total, currentPage, pageCount, perPage, setPage }) {
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: '1fr',
                        sm: 'repeat(2, minmax(0, 1fr))',
                        xl: 'repeat(3, minmax(0, 1fr))',
                    },
                    gridTemplateRows: !isFetching && !cars.length ? 'minmax(0, 1fr)' : undefined,
                    gap: 3,
                    alignItems: 'start',
                    alignContent: 'start',
                    minHeight: 0,
                    mb: !isFetching && !cars.length ? 0 : 3,
                }}
            >
                {isFetching ? (
                    Array.from({ length: perPage }, (_, index) => <SkeletonLoading key={index} />)
                ) : cars.length ? (
                    cars.map((car) => (
                        <CarCard
                            key={car.id}
                            car={car}
                        />
                    ))
                ) : (
                    <Box
                        sx={{
                            gridColumn: '1 / -1',
                            py: 8,
                            textAlign: 'center',
                            border: '1px dashed',
                            borderColor: 'divider',
                            borderRadius: 1,
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                        }}
                    >
                        <Typography
                            component="h2"
                            variant="h6"
                            sx={{ mb: 0.5 }}
                        >
                            No cars match these filters
                        </Typography>
                        <Typography color="text.secondary">Try changing or clearing your search criteria.</Typography>
                    </Box>
                )}
            </Box>
            {total > perPage && (
                <CustomPagination
                    pageCount={pageCount}
                    page={currentPage}
                    setPage={setPage}
                    isFetching={isFetching}
                    aria_label="Cars pagination"
                />
            )}
        </Box>
    );
}

export default CarsResults;
