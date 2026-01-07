import { Grid, Typography, Box, LinearProgress } from '@mui/material';
import image1 from '../../../images/top-10-pu-colleges-in-bangalore.png';
import React, { useState, useEffect } from 'react';

const Banner = () => {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const scrolled = document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const progress = (scrolled / height) * 100;
            setScrollProgress(progress);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            {/* Scroll Progress Bar */}
            <LinearProgress
                variant="determinate"
                value={scrollProgress}
                sx={{ position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 1000 }}
            />

            <Grid
                container
                spacing={2}
                sx={{
                    height: { xs: '60vh', sm: '50vh', md: '60vh' },
                    backgroundColor: '#4a7587',
                    p: { xs: 3, sm: 5 },
                    mt: { md: 10, xs: 8, sm: 8 },
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                }}
            >
                <Grid
                    item
                    xs={12}
                    md={6}
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        p: { xs: 2, sm: 3 },
                    }}
                >
                    <Typography
                        variant="h2"
                        sx={{
                            fontSize: { xs: '20px', sm: '24px', md: '30px' },
                            fontWeight: 600,
                            color: 'whitesmoke',
                            textAlign: 'center',
                            lineHeight: 1.3,
                        }}
                    >
                        Top 10 PU Colleges in Bangalore – Best Institutions for Science, Commerce & Arts
                    </Typography>
                </Grid>
                <Grid
                    item
                    xs={12}
                    md={6}
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        p: { xs: 2, sm: 3 },
                    }}
                >
                    <Box
                        component="img"
                        src={image1}
                        sx={{
                            width: { xs: '100%', sm: '80%', md: '100%' },
                            height: '50%',
                            borderRadius: 2,
                            boxShadow: 3,
                        }}
                        alt="Top 10 PU Colleges"
                    />
                </Grid>
            </Grid>
        </>
    );
};

export default Banner;