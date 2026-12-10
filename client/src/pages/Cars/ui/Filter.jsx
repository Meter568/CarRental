import { Button, Paper, Stack, TextField, Typography } from '@mui/material';

import FilterSelect from './FilterSelect';

function Filter({
    filterOptions,
    isFetchingFilterOptions,
    filterOptionsError,
    filters,
    onFilterChange,
    onClear,
    onRetryOptions,
}) {
    const hasFilters = Object.values(filters).some((value) => value !== '');
    const selectDisabled = isFetchingFilterOptions || Boolean(filterOptionsError);

    return (
        <Paper
            component="aside"
            variant="outlined"
            sx={{
                p: { xs: 2, sm: 2.5 },
                borderRadius: 1,
                backgroundColor: 'background.paper',
            }}
        >
            <Stack
                direction="row"
                sx={{ mb: 2 }}
            >
                <Typography
                    component="h2"
                    variant="subtitle1"
                    sx={{ fontWeight: 700 }}
                >
                    Refine search
                </Typography>
                <Button
                    size="small"
                    onClick={onClear}
                    disabled={!hasFilters}
                >
                    Clear
                </Button>
            </Stack>
            <Stack spacing={1.5}>
                <TextField
                    label="Model"
                    size="small"
                    value={filters.model}
                    onChange={(event) => onFilterChange('model', event.target.value)}
                    placeholder="e.g. Civic"
                />
                <TextField
                    label="Year"
                    size="small"
                    type="number"
                    value={filters.year}
                    onChange={(event) => onFilterChange('year', event.target.value)}
                    slotProps={{ htmlInput: { min: 1900, max: 2100 } }}
                />
                <TextField
                    label="Seats"
                    size="small"
                    type="number"
                    value={filters.seats}
                    onChange={(event) => onFilterChange('seats', event.target.value)}
                    slotProps={{ htmlInput: { min: 1, max: 99 } }}
                />
                <FilterSelect
                    id="brand-filter"
                    label="Brand"
                    value={filters.brandId}
                    options={filterOptions.brands}
                    onChange={(value) => onFilterChange('brandId', value)}
                    disabled={selectDisabled}
                />
                <FilterSelect
                    id="type-filter"
                    label="Type"
                    value={filters.typeId}
                    options={filterOptions.types}
                    onChange={(value) => onFilterChange('typeId', value)}
                    disabled={selectDisabled}
                />
                <FilterSelect
                    id="engine-filter"
                    label="Engine"
                    value={filters.engineId}
                    options={filterOptions.engines}
                    onChange={(value) => onFilterChange('engineId', value)}
                    disabled={selectDisabled}
                />
                <FilterSelect
                    id="transmission-filter"
                    label="Transmission"
                    value={filters.transmissionId}
                    options={filterOptions.transmissions}
                    onChange={(value) => onFilterChange('transmissionId', value)}
                    disabled={selectDisabled}
                />
                {filterOptionsError && (
                    <Button
                        size="small"
                        onClick={onRetryOptions}
                    >
                        Reload filter options
                    </Button>
                )}
            </Stack>
        </Paper>
    );
}

export default Filter;
