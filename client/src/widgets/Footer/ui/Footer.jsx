import { Box, IconButton, Link, Typography } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import XIcon from '@mui/icons-material/X';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import { Link as RouterLink, useNavigate } from 'react-router-dom';

const quickLinks = [
    { label: 'Home', to: '/' },
    { label: 'Cars', to: '/cars' },
    { label: 'About Us', to: '/about' },
];

const contactDetails = [
    { icon: <PhoneOutlinedIcon fontSize="small" />, label: '+38 (012) 345 67 89', href: 'tel:+380123456789' },
    { icon: <EmailOutlinedIcon fontSize="small" />, label: 'carrental@gmail.com', href: 'mailto:carrental@gmail.com' },
    { icon: <LocationOnOutlinedIcon fontSize="small" />, label: 'Kiev, Ukraine' },
];

function Footer() {
    const navigate = useNavigate();
    return (
        <Box
            component="footer"
            sx={{ bgcolor: '#081627', color: '#f5f7fa' }}
        >
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', md: '1.4fr 0.8fr 1fr' },
                    gap: { xs: 4, md: 8 },
                    width: '100%',
                    maxWidth: 1700,
                    mx: 'auto',
                    px: { xs: 3, md: 5 },
                    py: { xs: 5, md: 7 },
                }}
            >
                <Box>
                    <Box
                        component="img"
                        src="/images/logo.png"
                        alt="Logo"
                        sx={{
                            display: 'block',
                            width: 70,
                            height: 70,
                            objectFit: 'contain',
                            mb: 2,
                            cursor: 'pointer',
                        }}
                        onClick={() => navigate('/')}
                    />
                    <Typography sx={{ maxWidth: 360, color: 'rgba(245,247,250,0.72)', lineHeight: 1.7 }}>
                        Premium car rental service with a wide selection of luxury and everyday vehicles for all driving
                        needs
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                        <IconButton
                            href="https://www.facebook.com/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Facebook"
                            sx={{ color: '#f5f7fa', '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}
                        >
                            <FacebookIcon />
                        </IconButton>
                        <IconButton
                            href="https://www.instagram.com/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Instagram"
                            sx={{ color: '#f5f7fa', '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}
                        >
                            <InstagramIcon />
                        </IconButton>
                        <IconButton
                            href="https://x.com/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="X"
                            sx={{ color: '#f5f7fa', '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}
                        >
                            <XIcon />
                        </IconButton>
                    </Box>
                </Box>

                <Box>
                    <Typography
                        variant="h6"
                        sx={{ mb: 2, fontWeight: 700 }}
                    >
                        Quick Links
                    </Typography>
                    <Box
                        component="nav"
                        aria-label="Quick links"
                        sx={{ display: 'grid', gap: 1.5 }}
                    >
                        {quickLinks.map(({ label, to }) => (
                            <Link
                                key={to}
                                component={RouterLink}
                                to={to}
                                underline="none"
                                sx={{
                                    width: 'fit-content',
                                    color: 'rgba(245,247,250,0.72)',
                                    '&:hover': { color: '#35ad55' },
                                }}
                            >
                                {label}
                            </Link>
                        ))}
                    </Box>
                </Box>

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
            </Box>
            <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.12)' }}>
                <Typography
                    align="center"
                    sx={{ py: 2, px: 2, color: 'rgba(245,247,250,0.58)', fontSize: 14 }}
                >
                    © {new Date().getFullYear()} Mike. All rights reserved
                </Typography>
            </Box>
        </Box>
    );
}

export default Footer;
