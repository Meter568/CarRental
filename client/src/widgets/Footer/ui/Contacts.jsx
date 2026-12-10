import { Box, Link, Typography } from '@mui/material';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';

function Contacts() {
    const contactDetails = [
        { icon: <PhoneOutlinedIcon fontSize="small" />, label: '+38 (012) 345 67 89', href: 'tel:+380123456789' },
        {
            icon: <EmailOutlinedIcon fontSize="small" />,
            label: 'carrental@gmail.com',
            href: 'mailto:carrental@gmail.com',
        },
        { icon: <LocationOnOutlinedIcon fontSize="small" />, label: 'Kiev, Ukraine' },
    ];

    return (
        <Box>
            <Typography
                variant="h6"
                sx={{ mb: 2, fontWeight: 700 }}
            >
                Contact
            </Typography>
            <Box sx={{ display: 'grid', gap: 2 }}>
                {contactDetails.map(({ icon, label, href }) => (
                    <Box
                        key={label}
                        sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}
                    >
                        <Box sx={{ display: 'flex', color: '#35ad55' }}>{icon}</Box>
                        {href ? (
                            <Link
                                href={href}
                                underline="none"
                                sx={{ color: 'rgba(245,247,250,0.72)', '&:hover': { color: '#35ad55' } }}
                            >
                                {label}
                            </Link>
                        ) : (
                            <Typography sx={{ color: 'rgba(245,247,250,0.72)' }}>{label}</Typography>
                        )}
                    </Box>
                ))}
            </Box>
        </Box>
    );
}

export default Contacts;
