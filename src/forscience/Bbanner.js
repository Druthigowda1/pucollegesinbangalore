import { Grid, Typography } from '@mui/material';
import React from 'react';
import banner from '../images/bestpucollege/bbanner.png';

const Bbanner = () => {
    return (
        <Grid
            container
            spacing={0}
            sx={{
                position: 'relative',
                backgroundImage: `url(${banner})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: { md: '55vh', sm: '20vh', xs: '35vh' }, // Adjust height for mobile
                width: '100%',
                display: 'flex',
                flexDirection: { md: 'row', xs: 'column' },
                p: { md: '140px 40px', xs: '40px 20px', sm: '60px 30px' }, // Adjust padding for mobile
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
            {/* Overlay for transparent black background */}
            {/* <Grid
                item
                xs={12}
                sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(0, 0, 0, 0.7)', // Black transparent overlay
                    zIndex: 1,
                }}
            /> */}

            {/* Left Section: College List */}
            <Grid item xs={12} md={12} sx={{ zIndex: 2, textAlign: 'center', px: 5 }}>
                <Typography
                    variant='h2'
                    sx={{
                        fontSize: { md: '40px', xs: '24px', sm: '30px' }, // Adjust font size for mobile
                        color: '#ede4e4',
                        fontWeight: 600,
                        mb: 2,
                        mt: { xs: 8, sm: 20, md: 6 },
                        textAlign: 'center',
                    }}
                >
                    Best PU Colleges in Bangalore for science
                </Typography>

                {/* Scrolling text with animation */}
                {/* <Typography
                    variant='h6'
                    sx={{
                        fontSize: { md: '20px', xs: '16px', sm: '18px' }, // Adjust font size for mobile
                        color: '#ede4e4',
                        fontWeight: 400,
                        // mb: 2,
                        mt: { xs: 0, sm: 2, md: 1 },
                        textAlign: 'center',
                        whiteSpace: 'nowrap', // Prevent text from wrapping
                        overflow: 'hidden',
                        width: '100%',
                        display: 'inline-block',
                        animation: 'scrollText 15s linear infinite', // Shortened duration for mobile
                    }}
                >
                    Best PU colleges in Bangalore offer quality education and a wide range of courses to help students build a successful future
                </Typography> */}
            </Grid>

            {/* Add CSS for animation */}
            {/* <style jsx>{`
                @keyframes scrollText {
                    0% {
                        transform: translateX(100%);
                    }
                    100% {
                        transform: translateX(-100%);
                    }
                }
            `}</style> */}
        </Grid>
    );
};

export default Bbanner;
