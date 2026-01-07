import { Grid, Typography, Box, AppBar, Button } from '@mui/material';
import image1 from '../../../images/top-10-pu-colleges-in-bangalore.png';
import React, { useState, useEffect } from 'react';


const Banner = () => {

    return (
        <Grid
            container
            spacing={2}
            sx={{
                height: { xs: '60vh', sm: '50vh', md: '60vh' }, // Adjust height dynamically
                backgroundColor: '#4a7587',
                p: { xs: 3, sm: 5 }, // Responsive padding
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
                    p: { xs: 2, sm: 3 }, // Padding for better spacing
                }}
            >
                <Typography
                    variant="h2"
                    sx={{
                        fontSize: { xs: '20px', sm: '24px', md: '30px' }, // Adjust font size
                        fontWeight: 600,
                        color: 'whitesmoke',
                        textAlign: 'center',
                        lineHeight: 1.3, // Better readability
                    }}
                >
                    Top Choices: Good PU Colleges in Bangalore for Science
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
                    p: { xs: 2, sm: 3 }, // Ensuring consistent spacing
                }}
            >
                <Box
                    component="img"
                    src={image1}
                    sx={{
                        width: { xs: '100%', sm: '80%', md: '100%' }, // Dynamic image size
                        height: '50%',
                        // maxWidth: '100%',
                        borderRadius: 2, // Softer edges
                        boxShadow: 3, // Light shadow for depth
                    }}
                    alt="Top 10 PU Colleges"
                />
            </Grid>

        </Grid>
    );
};

export default Banner;
