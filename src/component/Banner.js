import { Grid, Typography, TextField, Button } from '@mui/material';
import React from 'react';
import banner from '../images/banner-image.png';

const Banner = () => {
    const colleges = [
        "1. St. Joseph's Pre-University College",
        "2. Mount Carmel PU College",
        "3. Presidency PU College",
        "4. Bangalore Institute of Technology (BIT) PU College",
        "5. Mallya Aditi International School PU College",
    ];

    return (
        <Grid
            container
            spacing={0}
            sx={{
                backgroundImage: `url(${banner})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: { md: '80vh', sm: '50vh', xs: '80vh' },
                width: '100%',
                display: 'flex',
                flexDirection: { md: 'row', xs: 'column' },
                p: { md: '140px 40px', xs: '60px 30px', sm: 2 },

            }}
        >
            {/* Left Section: College List */}
            <Grid item xs={12} md={7} sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <Typography
                    variant='h2'
                    sx={{
                        fontSize: { md: '40px', xs: '25px', sm: '30px' },
                        color: '#ede4e4',
                        fontWeight: 600,
                        mb: 2,
                        mt: { xs: 2, sm: 12, md: 0 }
                    }}
                >
                    PU Colleges in Bangalore
                </Typography>
                <Typography sx={{ fontSize: { md: '20px', xs: '16px', sm: '18px' }, color: '#ede4e4', mb: 3 }}>
                    Excellent schooling that focuses on academics, extracurricular activities & career-focused programs,
                    giving students a solid basis for future academic ambitions or professional careers.
                </Typography>

                {/* List of Colleges */}
                <Grid container direction="column" spacing={1}>
                    {colleges.map((college, index) => (
                        <Grid item key={index}>
                            <Typography
                                sx={{
                                    fontSize: { md: '18px', xs: '16px', sm: '18px' },
                                    color: '#ede4e4',
                                    fontWeight: 500,
                                    // mt: 1,
                                }}
                            >
                                {college}
                            </Typography>
                        </Grid>
                    ))}
                </Grid>
            </Grid>

            {/* Right Section: Form */}
            <Grid
                item
                xs={12}
                md={4.5}
                sx={{
                    display: { xs: 'none', md: 'block' },
                    backgroundColor: 'rgba(255, 255, 255, 0.7)',
                    padding: 1,
                    borderRadius: 2,
                }}
            >
                <form sx={{ padding: 3 }}>
                    <Typography
                        variant="h6"
                        sx={{ color: 'black', mb: 2, fontWeight: 600 }}
                    >
                        Interested in learning more? Fill out the form below:
                    </Typography>

                    {/* Name Field */}
                    <TextField
                        label="Full Name"
                        variant="outlined"
                        fullWidth
                        sx={{ mb: 3 }}
                    />

                    {/* Email Field */}
                    <TextField
                        label="Phone Numbe"
                        variant="outlined"
                        fullWidth
                        sx={{ mb: 3 }}
                    />

                    {/* Phone Field */}
                    <TextField
                        label="Message"
                        variant="outlined"
                        fullWidth
                        sx={{ mb: 2 }}
                    />

                    <Button variant='contained' sx={{ background: '#61819a', mt: 2, fontSize: '18px', textTransform: 'none' }} fullWidth>
                        Submit
                    </Button>
                </form>
            </Grid>
        </Grid>
    );
};

export default Banner;
