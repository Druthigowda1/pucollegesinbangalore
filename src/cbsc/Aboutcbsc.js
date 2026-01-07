import React from 'react';
import { Grid, Typography, Box, useMediaQuery, useTheme, CardContent, Card, TextField, Button, Divider } from '@mui/material';
// import banner2 from '../images/aboutussss.png';
import { useNavigate } from 'react-router-dom';

const Courses = () => {
    const navigate = useNavigate();

    const handleViewMoreClick = (path) => {
        if (path.startsWith('http')) {
            window.location.href = path;
        } else {
            navigate(path);
        }
    };

    const theme = useTheme();
    const isTablet = useMediaQuery(theme.breakpoints.between('xs', 'sm', 'md'));

    const colleges = [
        {
            name: "BASE PU College",
            description: "Known for integrated JEE and NEET coaching",
            location: 'Bangalore, Rajajinagar',
            path: 'https://www.getmycollege.com/college/bangalore/the-bes-pu-college'
        },
        {
            name: "Narayana PU College",
            description: "One of the top colleges with intensive training programs and guide the students not only for board exams but also for other competitive exams such as JEE, NEET, etc. ",
            location: 'Bangalore, JP Nagar',
            path: 'https://www.getmycollege.com/college/bangalore/christ-pu-college'
        },
        {
            name: "MS Ramaiah PU College",
            description: "Support for competitive exams such as NEET, JEE, and CET is available alongside regular curriculum classes.",
            location: 'Bangalore, Mattikere',
            path: 'https://www.getmycollege.com/college/bangalore/ms-ramaiah-composite-pu-college'
        },
        {
            name: "RV PU College",
            description: "Faculties with experience of years help students prepare for competitive exams like NEET, JEE, and others.",
            location: 'Bangalore, Jayanagar',
            path: 'https://www.getmycollege.com/college/bangalore/rv-pu-college/courses-and-fees'
        },
        {
            name: "NMKRV PU College",
            description: " Through them, a student can master complex scientific principles and thereby prepare for competitive exams like NEET and JEE.",
            location: 'Bangalore, Jayanagar',
            path: 'https://www.getmycollege.com/college/bangalore/nmkrv-pu-college'
        },
        {
            name: "BGS PU College",
            description: "A well-established college offering science streams with excellent infrastructure and faculty.",
            location: 'Bangalore, Jayanagar',
            path: 'https://www.getmycollege.com/college/bangalore/bgs-pu-college'
        },
        {
            name: "National College, Basavanagudi",
            description: "A well-established college offering science streams with excellent infrastructure and faculty.",
            location: 'Bangalore, Jayanagar',
            path: 'https://www.getmycollege.com/college/bangalore/national-college-basavanagudi'
        },

    ];

    return (
        <Grid container spacing={0}
            sx={{
                width: '100vw',
                backgroundColor: '#fff',
                padding: '10px 40px',
                overflowX: 'hidden',
                height: { md: '110vh', xs: '160vh', sm: '135vh' },
            }}
        >
            <Typography
                variant="h2"
                sx={{
                    color: '#ff6c00',
                    textAlign: 'center',
                    fontWeight: 600,
                    fontFamily: 'Arial, sans-serif',
                    fontSize: '30px',
                    mb: { md: -3, xs: 2, sm: -3 },
                }}
            >
                Best CBSE PU colleges in Bangalore
            </Typography>

            <Grid container item xs={12} spacing={2} sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Grid item xs={12} md={8}>
                    <Box
                        sx={{
                            height: '90vh',
                            overflowY: 'auto',
                            '&:hover': {
                                overflowY: 'scroll',
                            },
                            '&::-webkit-scrollbar': {
                                display: 'none',
                            },
                            msOverflowStyle: 'none',
                            scrollbarWidth: 'none',
                        }}
                    >
                        {colleges.map((college, index) => (
                            <Grid item xs={12} key={index} sx={{ mb: 2 }}>
                                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', padding: '10px', border: '1px solid #ccc' }}>
                                    <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                        <Typography variant="h2" sx={{ fontSize: { xs: '18px', md: '20px' }, fontWeight: 600, color: '#1274c0', cursor: 'pointer' }} onClick={() => handleViewMoreClick(college.path)}>
                                            {college.name}
                                        </Typography>
                                        <Typography variant="body2" sx={{ fontSize: { xs: '14px', md: '16px' }, mt: 2 }}>
                                            {college.location}
                                        </Typography>
                                        <Typography variant="body2" sx={{ fontSize: { xs: '14px', md: '16px' }, mt: 2 }}>
                                            {college.description}
                                        </Typography>
                                        <Button variant='contained' sx={{ mt: 1 }} onClick={() => handleViewMoreClick(college.path)}>
                                            Send Enquiry
                                        </Button>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Box>
                </Grid>

                <Grid item xs={12} md={3}>
                    <Box
                        sx={{
                            backgroundColor: 'rgba(255, 255, 255, 0.7)',
                            padding: 5,
                            borderRadius: 2,
                            border: '1px solid #ccc',
                            height: 'auto',
                            width: '100%',
                            mt: 20,
                            ml: -10
                        }}
                    >
                        <form>
                            <Typography
                                variant="h6"
                                sx={{ color: 'black', mb: 2, fontWeight: 600 }}
                            >
                                Interested in <span style={{ color: '#0076d7' }}>learning more?</span> Fill out the form below:
                            </Typography>

                            <TextField
                                label="Full Name"
                                variant="outlined"
                                fullWidth
                                sx={{ mb: 2 }}
                            />

                            <TextField
                                label="Phone Number"
                                variant="outlined"
                                fullWidth
                                sx={{ mb: 2 }}
                            />

                            <TextField
                                label="Message"
                                variant="outlined"
                                fullWidth
                                sx={{ mb: 2 }}
                            />

                            <Button variant='contained' sx={{ fontSize: '16px', textTransform: 'none' }} fullWidth>
                                Submit
                            </Button>
                        </form>
                    </Box>
                </Grid>
            </Grid>
        </Grid>
    );
};

export default Courses;

