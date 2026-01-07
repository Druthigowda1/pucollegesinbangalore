import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Grid, Typography, Button, Box, Popover, AppBar, Drawer, IconButton, Toolbar } from '@mui/material';
import { ArrowDropDown, ArrowDropUp, Menu as MenuIcon, Close as CloseIcon, House as HouseIcon, LocalPhone as LocalPhoneIcon, CastForEducation as CastForEducationIcon, School as SchoolIcon, Info as InfoIcon, Book as BookIcon } from '@mui/icons-material';
import logo from '../../../images/logo.png';

const Header1 = () => {
    const navigate = useNavigate();
    const [anchorEl, setAnchorEl] = useState(null);
    const [drawerOpen, setDrawerOpen] = useState(false);

    const handlePopoverOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handlePopoverClose = () => {
        setAnchorEl(null);
    };

    const toggleDrawer = (open) => () => {
        setDrawerOpen(open);
    };

    return (
        <AppBar position='absolute' sx={{ background: '#fff', boxShadow: 'none' }}>
            <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', px: { xs: 2, md: 4 } }}>

                {/* Logo */}
                <Box
                    component="img"
                    src={logo}
                    alt="Logo"
                    sx={{
                        width: { xs: '50%', sm: '40%', md: '25%' },
                        cursor: 'pointer',
                    }}
                    onClick={() => navigate('/')}
                />

                {/* Desktop Navigation */}
                <Box
                    sx={{
                        display: { xs: 'none', md: 'flex' },
                        gap: 3,
                        flexWrap: 'wrap',
                        alignItems: 'center',
                    }}
                >
                    <Button sx={{ color: 'black', fontWeight: 400, textTransform: 'none' }} onClick={() => navigate('/')}>
                        Home
                    </Button>
                    <Button sx={{ color: 'black', fontWeight: 400, textTransform: 'none' }} onClick={() => window.location.href = 'https://www.getmycollege.com/about-us'}>
                        About
                    </Button>
                    <Button sx={{ color: 'black', fontWeight: 400, textTransform: 'none' }} onClick={handlePopoverOpen}>
                        Academics {anchorEl ? <ArrowDropUp /> : <ArrowDropDown />}
                    </Button>
                    <Popover
                        open={Boolean(anchorEl)}
                        anchorEl={anchorEl}
                        onClose={handlePopoverClose}
                        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
                    >
                        <Box sx={{ display: 'flex', flexDirection: 'column', padding: 1 }}>
                            <Typography sx={{ p: 1, cursor: 'pointer' }} onClick={() => navigate('/science-page')}>Science Stream</Typography>
                            <Typography sx={{ p: 1, cursor: 'pointer' }} onClick={() => navigate('/commerce-page')}>Commerce Stream</Typography>
                            <Typography sx={{ p: 1, cursor: 'pointer' }} onClick={() => navigate('/arts-page')}>Arts Stream</Typography>
                        </Box>
                    </Popover>
                    <Button sx={{ color: 'black', fontWeight: 400, textTransform: 'none' }} onClick={() => navigate('/admission-page')}>
                        Admissions
                    </Button>
                    <Button sx={{ color: 'black', fontWeight: 400, textTransform: 'none' }} onClick={() => window.location.href = 'https://www.getmycollege.com/contact-us'}>
                        Contact
                    </Button>
                    <Button sx={{ color: 'black', fontWeight: 400, textTransform: 'none' }} onClick={() => navigate('/blog-page')}>
                        Blog
                    </Button>
                </Box>

                {/* Mobile Drawer Toggle */}
                <IconButton onClick={toggleDrawer(true)} sx={{ display: { xs: 'flex', md: 'none' }, color: 'black' }}>
                    <MenuIcon />
                </IconButton>

                {/* Mobile Drawer */}
                <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer(false)}>
                    <Box sx={{ width: 250, p: 2 }}>
                        <IconButton onClick={toggleDrawer(false)} sx={{ alignSelf: 'flex-end', color: 'black' }}>
                            <CloseIcon />
                        </IconButton>

                        {[
                            { label: 'Home', icon: <HouseIcon />, path: '/' },
                            { label: 'About', icon: <InfoIcon />, path: 'https://www.getmycollege.com/about-us' },
                            { label: 'Academics', icon: <SchoolIcon />, popover: true },
                            { label: 'Admissions', icon: <CastForEducationIcon />, path: '/admission-page' },
                            { label: 'Contact', icon: <LocalPhoneIcon />, path: 'https://www.getmycollege.com/contact-us' },
                            { label: 'Blog', icon: <BookIcon />, path: '/blog-page' }
                        ].map((item, index) => (
                            <Button
                                key={index}
                                sx={{ width: '100%', justifyContent: 'flex-start', color: 'black', textTransform: 'none', fontSize: '1.1rem' }}
                                onClick={item.popover ? handlePopoverOpen : () => navigate(item.path)}
                            >
                                {item.icon} {item.label}
                                {item.popover && (anchorEl ? <ArrowDropUp sx={{ ml: 'auto' }} /> : <ArrowDropDown sx={{ ml: 'auto' }} />)}
                            </Button>
                        ))}

                        {Boolean(anchorEl) && (
                            <Popover
                                open={Boolean(anchorEl)}
                                anchorEl={anchorEl}
                                onClose={handlePopoverClose}
                                anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                                transformOrigin={{ vertical: 'top', horizontal: 'left' }}
                            >
                                <Box sx={{ display: 'flex', flexDirection: 'column', padding: 1 }}>
                                    <Typography sx={{ p: 1, cursor: 'pointer' }} onClick={() => navigate('/science-page')}>Science Stream</Typography>
                                    <Typography sx={{ p: 1, cursor: 'pointer' }} onClick={() => navigate('/commerce-page')}>Commerce Stream</Typography>
                                    <Typography sx={{ p: 1, cursor: 'pointer' }} onClick={() => navigate('/arts-page')}>Arts Stream</Typography>
                                </Box>
                            </Popover>
                        )}
                    </Box>
                </Drawer>
            </Toolbar>
        </AppBar>
    );
};

export default Header1;
