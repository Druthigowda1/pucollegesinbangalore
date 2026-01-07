import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Grid, Typography, Button, Box, Popover, AppBar, Drawer, IconButton } from '@mui/material';
import { ArrowDropDown } from '@mui/icons-material';
import ArrowDropUp from '@mui/icons-material/ArrowDropUp';
import logo from '../../images/logo.png';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close'
import HouseIcon from '@mui/icons-material/House';
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
import CastForEducationIcon from '@mui/icons-material/CastForEducation';
import SchoolIcon from '@mui/icons-material/School';
import InfoIcon from '@mui/icons-material/Info';
import BookIcon from '@mui/icons-material/Book';

const Header1 = () => {
    const navigate = useNavigate();
    const [anchorEl, setAnchorEl] = useState(null); // For Popover
    const [drawerOpen, setDrawerOpen] = useState(false); // For Drawer

    const [scrollPosition, setScrollPosition] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrollPosition(window.scrollY);
        };

        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const isScrolled = scrollPosition > 0;



    // Handle Popover Open/Close
    const handlePopoverOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handlePopoverClose = () => {
        setAnchorEl(null);
    };

    const toggleDrawer = (open) => () => {
        setDrawerOpen(open);
    };


    const toggleCloser = (open) => (event) => {
        if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
            return;
        }
        setDrawerOpen(open);
    };


    return (
        <AppBar
            position='absolute'
            sx={{
                // backgroundColor: isScrolled ? "#fff" : "transparent",
                transition: "background-color 2.0s ease",
                // boxShadow: isScrolled ? "0px 4px 10px rgba(0, 0, 0, 0.2)" : "0px 4px 10px rgba(255, 255, 255, 0.2)",
                // borderBottom: isScrolled ? "1px solid white" : "0px solid #bdbdbd",



            }}
        >
            <Grid
                container

                sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    padding: { md: '0px 40px', sm: '0px 40px', xs: '0px 30px' },
                    backgroundColor: 'white'

                }}
            >
                {/* Logo */}
                <Grid item xs={6} md={4} sx={{ textAlign: { xs: 'left', md: 'left' } }}>
                    <Box
                        component="img"
                        src={logo}
                        alt="Logo"
                        sx={{
                            width: { xs: '80%', md: '40%', sm: '70%' }, // Adjusts width responsively
                            height: { xs: '80%', md: '40%', sm: '70%' }, // Adjusts height responsively
                            cursor: 'pointer'
                        }} onClick={() => navigate('/')}
                    />
                </Grid>


                {/* Desktop Navigation */}
                <Grid
                    item
                    xs={6}
                    md={8}
                    sx={{
                        display: { xs: 'none', md: 'flex' },
                        justifyContent: { xs: 'center', md: 'flex-end' },
                        gap: 10,
                    }}
                >
                    <Button sx={{ color: 'black', fontWeight: 400, fontSize: '1.2rem', textTransform: 'none' }} onClick={() => navigate('/')}>
                        Home
                    </Button>
                    <Button
                        sx={{ color: 'black', fontWeight: 400, fontSize: '1.2rem', textTransform: 'none' }}
                        onClick={() => window.location.href = 'https://www.getmycollege.com/about-us'}
                    >
                        About
                    </Button>
                    <Button
                        sx={{ color: 'black', fontWeight: 400, fontSize: '1.2rem', textTransform: 'none' }}
                        onClick={handlePopoverOpen}
                    >
                        Academics
                        {anchorEl ? <ArrowDropUp /> : <ArrowDropDown />}
                    </Button>
                    <Popover
                        open={Boolean(anchorEl)}
                        anchorEl={anchorEl}
                        onClose={handlePopoverClose}
                        anchorOrigin={{
                            vertical: 'bottom',
                            horizontal: 'left',
                        }}
                        transformOrigin={{
                            vertical: 'top',
                            horizontal: 'left',
                        }}
                    >
                        <Box sx={{ display: 'flex', flexDirection: 'column', padding: 1 }}>
                            <Typography sx={{ p: 2, color: 'black', fontSize: '1rem', textTransform: 'none', cursor: 'pointer' }} onClick={() => navigate('/science-page')}>
                                Science Stream
                            </Typography>
                            <Typography sx={{ p: 2, color: 'black', fontSize: '1rem', textTransform: 'none', cursor: 'pointer' }} onClick={() => navigate('/commerce-page')}>
                                Commerce Stream
                            </Typography>
                            <Typography sx={{ p: 2, color: 'black', fontSize: '1rem', textTransform: 'none', cursor: 'pointer' }} onClick={() => navigate('/arts-page')}>
                                Arts Stream
                            </Typography>
                        </Box>
                    </Popover>
                    <Button sx={{ color: 'black', fontWeight: 400, fontSize: '1.2rem', textTransform: 'none' }} onClick={() => navigate('/admission-page')}>
                        Admissions
                    </Button>
                    <Button sx={{ color: 'black', fontWeight: 400, fontSize: '1.2rem', textTransform: 'none' }} onClick={() => window.location.href = 'https://www.getmycollege.com/contact-us'}>
                        Contact
                    </Button>
                    <Button sx={{ color: 'black', fontWeight: 400, fontSize: '1.2rem', textTransform: 'none' }} onClick={() => navigate('/blog-page')}>
                        Blog
                    </Button>
                </Grid>

                {/* Mobile Drawer Toggle */}
                <Grid
                    item
                    xs={6}
                    md={false}
                    sx={{
                        display: { xs: 'flex', md: 'none' },
                        justifyContent: 'flex-end',
                    }}
                >
                    <IconButton onClick={toggleDrawer(true)} sx={{ color: 'black' }}>
                        <MenuIcon />
                    </IconButton>
                </Grid>

                {/* Mobile Drawer */}
                <Drawer
                    anchor="right"
                    open={drawerOpen}
                    onClose={toggleDrawer(false)}
                >
                    <Box
                        sx={{
                            width: 250,
                            padding: 2,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'flex-start',  // Aligns content to the left
                        }}
                    >
                        <IconButton
                            onClick={(event) => {
                                event.preventDefault();
                                toggleCloser(false)(event);
                            }}
                            sx={{ color: 'black', alignSelf: 'flex-end' }}
                        >
                            <CloseIcon />
                        </IconButton>

                        <Button
                            sx={{ width: '100%', justifyContent: 'flex-start', color: 'black', fontSize: '1.2rem', textTransform: 'none' }}
                            onClick={() => navigate('/')}
                        >
                            <HouseIcon sx={{ mr: 2 }} /> Home
                        </Button>

                        <Button
                            sx={{ width: '100%', justifyContent: 'flex-start', color: 'black', fontSize: '1.2rem', textTransform: 'none' }}
                            onClick={() => window.location.href = 'https://www.getmycollege.com/about-us'}
                        >
                            <InfoIcon sx={{ mr: 2 }} /> About
                        </Button>

                        <Button
                            sx={{ width: '100%', justifyContent: 'flex-start', color: 'black', fontSize: '1.2rem', textTransform: 'none' }}
                            onClick={handlePopoverOpen}
                        >
                            <SchoolIcon sx={{ mr: 2 }} /> Academics
                            {anchorEl ? <ArrowDropUp /> : <ArrowDropDown />}
                        </Button>

                        <Popover
                            open={Boolean(anchorEl)}
                            anchorEl={anchorEl}
                            onClose={handlePopoverClose}
                            anchorOrigin={{
                                vertical: 'bottom',
                                horizontal: 'left',
                            }}
                            transformOrigin={{
                                vertical: 'top',
                                horizontal: 'left',
                            }}
                        >
                            <Box sx={{ display: 'flex', flexDirection: 'column', padding: 1 }}>
                                <Typography sx={{ p: 2, color: 'black', fontSize: '1rem', cursor: 'pointer' }} onClick={() => navigate('/science-page')}>
                                    Science Stream
                                </Typography>
                                <Typography sx={{ p: 2, color: 'black', fontSize: '1rem', cursor: 'pointer' }} onClick={() => navigate('/commerce-page')}>
                                    Commerce Stream
                                </Typography>
                                <Typography sx={{ p: 2, color: 'black', fontSize: '1rem', cursor: 'pointer' }} onClick={() => navigate('/arts-page')}>
                                    Arts Stream
                                </Typography>
                            </Box>
                        </Popover>

                        <Button
                            sx={{ width: '100%', justifyContent: 'flex-start', color: 'black', fontSize: '1.2rem', textTransform: 'none' }}
                            onClick={() => navigate('/admission-page')}
                        >
                            <CastForEducationIcon sx={{ mr: 2 }} /> Admissions
                        </Button>

                        <Button
                            sx={{ width: '100%', justifyContent: 'flex-start', color: 'black', fontSize: '1.2rem', textTransform: 'none' }} onClick={() => window.location.href = 'https://www.getmycollege.com/contact-us'}
                        >
                            <LocalPhoneIcon sx={{ mr: 2 }} /> Contact
                        </Button>
                        <Button
                            sx={{ width: '100%', justifyContent: 'flex-start', color: 'black', fontSize: '1.2rem', textTransform: 'none' }} onClick={() => window.location.href = 'https://www.getmycollege.com/contact-us'}
                        >
                            <BookIcon sx={{ mr: 2 }} /> Blog
                        </Button>
                    </Box>
                </Drawer>

            </Grid>
        </AppBar>
    );
};

export default Header1;
