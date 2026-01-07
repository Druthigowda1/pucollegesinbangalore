import { Grid, Typography, Box } from '@mui/material';
import React from 'react';
import banner from '../../images/banner-image.png';

const Banner = () => {
    return (
        <Grid
            container
            spacing={0}
            sx={{
                backgroundImage: `url(${banner})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: { md: '55vh', sm: '35vh', xs: 'auto' },
                width: '100%',
                display: 'flex',
                alignItems: 'center', // Centers content vertically
                justifyContent: 'center', // Centers content horizontally
                position: 'relative',
                p: { md: '40px 60px', xs: '60px 30px', sm: '40px 30px' },
            }}
        >
            {/* Light grey transparent overlay */}
            <Box
                sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    // backgroundColor: 'rgba(211, 211, 211, 0.5)', // Light grey with 50% transparency
                    zIndex: 1,
                }}
            />

            {/* Centered content */}
            <Box
                sx={{
                    textAlign: 'center',
                    zIndex: 2, // Ensures content is above the overlay
                    color: '#000', // Black text for contrast
                    backgroundColor: 'rgba(140, 149, 171, 0.5)', // Transparent version of #8c95ab (50% opacity)
                    padding: 2, // Adds some padding inside the box
                    borderRadius: 2, // Optional: Adds rounded corners
                }}
            >
                <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2, color: 'white', fontSize: { xs: '20px', md: '30px', sm: '30px' } }}>
                    College Admissions
                </Typography>
                <Typography variant="h5" sx={{ color: 'white', fontSize: { xs: '16px', md: '24px', sm: '20px' } }}>
                    Find the best colleges and secure your admission now.
                </Typography>
            </Box>

        </Grid>
    );
};

export default Banner;
