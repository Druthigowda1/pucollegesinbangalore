import React from 'react';
import { Card, CardContent, CardMedia, Typography, Grid, Box, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

// Image Imports
import st from '../images/sent-joseph.avif';
import Christ from "../images/christ-college.jpg";
import rv from "../images/rv-college.jpg";
import Bangalore from "../images/bangalore-college.png";
import National from '../images/national-pu-college.jpg';
import Mallya from '../images/mallaya-pu-college.jpg';

// College Data
const colleges = [
    {
        name: "SSMRV PU College",
        description: "Science, Commerce, Arts, Career-Oriented Learning ",
        imageUrl: st,
        path: 'https://www.getmycollege.com/college/bangalore/ssmrv-pu-college/courses-and-fees'
    },
    {
        name: "Christ Junior College",
        description: "Science, Commerce, Humanities Stream",
        imageUrl: Christ,
        path: 'https://www.getmycollege.com/college/bangalore/christ-pu-college'
    },
    {
        name: "RV Pre-University College",
        description: "Science, Commerce, Arts",
        imageUrl: rv,
        path: 'https://www.getmycollege.com/college/bangalore/rv-pu-college'
    },
    {
        name: "Mount Carmel PU College",
        description: "Science, Commerce, Arts",
        imageUrl: Bangalore,
        path: 'https://www.getmycollege.com/college/bangalore/mount-carmel-pu-college'
    },
    {
        name: "National College, Basavanagudi",
        description: "Science, Commerce, Arts",
        imageUrl: National,
        path: 'https://www.getmycollege.com/college/bangalore/national-college-basavanagudi'
    },
    {
        name: "Dayananda Sagar PU College",
        description: "Science, Commerce",
        imageUrl: Mallya,
        path: 'https://www.getmycollege.com/college/bangalore/dayananda-sagar-pu-college'
    },
];

const Colleges = () => {
    const navigate = useNavigate();

    const handleViewMoreClick = (path) => {
        if (path.startsWith('http')) {
            window.location.href = path;
        } else {
            navigate(path);
        }
    };

    return (
        <Box sx={{ px: { xs: 2, md: 6 }, py: { xs: 4, md: 6 } }}>
            <Typography
                variant="h2"
                sx={{
                    color: '#01234c',
                    fontSize: { xs: '24px', md: '30px' },
                    fontWeight: 600,
                    fontFamily: 'serif',
                    textAlign: 'center',
                    mb: 4
                }}
            >
                Explore Best PU Colleges in Bangalore
            </Typography>

            <Grid container spacing={4}>
                {colleges.map((college, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index}>
                        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', boxShadow: 12, }}>
                            <Box
                                sx={{
                                    overflow: 'hidden',
                                    '&:hover img': {
                                        transform: 'scale(1.1)',
                                        transition: 'transform 0.3s ease-in-out'
                                    }
                                }}
                            >
                                <CardMedia
                                    component="img"
                                    height="250"
                                    image={college.imageUrl}
                                    alt={college.name}
                                    sx={{ transition: 'transform 0.3s ease-in-out' }}
                                />
                            </Box>
                            <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                <Typography variant="h2" sx={{ fontSize: { xs: '18px', md: '20px' }, fontWeight: 600 }}>
                                    {college.name}
                                </Typography>
                                <Typography variant="body2" sx={{ fontSize: { xs: '14px', md: '16px' }, mt: 1 }}>
                                    <span>Stream : </span>  {college.description}
                                </Typography>
                                <Button
                                    variant="contained"
                                    sx={{
                                        mt: 1,
                                        backgroundColor: '#2b8cb5',
                                        color: '#fff',
                                        fontSize: { xs: '14px', md: '16px' },
                                        fontWeight: 600,
                                        // borderRadius: '20px',
                                        textTransform: 'none',
                                        width: 'fit-content', // Adjust width to fit the text
                                        px: 3, // Add horizontal padding for better spacing
                                        display: 'block', // Ensures block-level centering
                                        mx: 'auto' // Centers the button horizontally
                                    }}
                                    onClick={() => handleViewMoreClick(college.path)}
                                >
                                    Know More
                                </Button>

                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%', mt: 4 }}>
                <Button
                    variant="contained"
                    sx={{
                        backgroundColor: '#2b8cb5',
                        borderRadius: '40px',
                        fontWeight: 600,
                        textTransform: 'none',
                        fontSize: { xs: '16px', md: '18px' },
                        px: { xs: 3, md: 4 },
                        py: { xs: 1, md: 1 }
                    }}
                    onClick={() => window.location.href = 'https://www.getmycollege.com/colleges/top-pu-colleges-in-bangalore'}
                >
                    Explore More
                </Button>
            </Box>
        </Box>
    );
};

export default Colleges;