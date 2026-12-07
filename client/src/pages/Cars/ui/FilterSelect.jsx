import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';

function FilterSelect({ id, label, value, options, onChange, disabled }) {
    return (
        <FormControl
            fullWidth
            size="small"
            disabled={disabled}
        >
            <InputLabel id={`${id}-label`}>{label}</InputLabel>
            <Select
                labelId={`${id}-label`}
                id={id}
                value={value}
                label={label}
                onChange={(event) => onChange(event.target.value)}
            >
                <MenuItem value="">Any</MenuItem>
                {options.map((option) => (
                    <MenuItem
                        key={option.id}
                        value={option.id}
                    >
                        {option.title}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    );
}

export default FilterSelect;
