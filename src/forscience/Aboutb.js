import { Grid, Typography, Box, Button, CardContent, Card } from '@mui/material';
import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const numberStyles = [
    { bg: '#B0D0E9', color: 'black' }, // Light blue
    { bg: '#BEE8A6', color: 'black' }, // Light green
    { bg: '#F8E58C', color: 'black' }, // Light yellow
    { bg: '#F5B68C', color: 'black' }, // Light orange
    { bg: '#F59A9A', color: 'black' }, // Light red
    { bg: '#D9A5D9', color: 'black' }, // Light purple
];
const cardData = [
    { text: 'Academic Excellence', description: 'Verify that the college has a track record of excellent academic achievement and provides challenging subject courses.' },
    { text: 'Faculty and Facilities', description: 'Seek out knowledgeable instructors and a campus that is well-equipped with contemporary classrooms, libraries, and labs.' },
    { text: 'Extracurricular Activities', description: 'Seek out chances in sports, the arts, and culture since holistic development is crucial.' },
    { text: 'Reputation and Alumni', description: 'You can network and discover professional chances by attending a college with accomplished alumni in your field of interest.' },
    { text: 'Location and Accessibility', description: "For convenience, think about attending a college near home or one in Bangalore's most prestigious educational district." },
];

// College Data
const colleges = [
    {
        name: "St. Joseph's PU College",
        description: "Established in 1882, this college offers a rigorous science curriculum with state-of-the-art laboratories, fostering both academic excellence and holistic development.",
        location: 'Bangalore, Shanatala Nagar',
        path: 'https://www.getmycollege.com/college/bangalore/st-joseph-pu-college'
    },
    {
        name: "Christ Junior College",
        description: "Known for its high academic standards, Christ Junior College provides comprehensive science programs and emphasizes overall student development",
        location: 'Bangalore, S.G. Palya',
        path: 'https://www.getmycollege.com/college/bangalore/christ-pu-college'
    },
    {
        name: "Mount Carmel College",
        description: "A premier institution for women, offering diverse science streams with modern facilities and a focus on research and innovation.",
        location: 'Bangalore, Palace Road',
        path: 'https://www.getmycollege.com/college/bangalore/mount-carmel-pu-college'
    },
    {
        name: "NMKRV PU College",
        description: "Known for its dedicated faculty and comprehensive science curriculum, fostering academic excellence",
        location: 'Bangalore, Jayanagar',
        path: 'https://www.getmycollege.com/college/bangalore/nmkrv-pu-college'
    },
    {
        name: "National College, Basavanagudi",
        description: "A well-established college offering science streams with excellent infrastructure and faculty. ",
        location: 'Bangalore, Jayanagar',
        path: 'https://www.getmycollege.com/college/bangalore/national-college-basavanagudi'
    },

];

const Aboutb = () => {
    const navigate = useNavigate();

    const handleViewMoreClick = (path) => {
        if (path.startsWith('http')) {
            window.location.href = path;
        } else {
            navigate(path);
        }
    };
    return (
        <Grid
            container
            spacing={3}
            sx={{
                backgroundColor: '#fcfcfc',
                minHeight: '70vh',
                p: { xs: '20px ', md: '40px 60px' },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
            }}
        >
            {/* Title Section */}
            <Grid item xs={12} textAlign="left">
                <Typography variant="h2" sx={{ fontSize: { xs: '22px', md: '30px' }, fontWeight: 600, fontFamily: 'serif', color: '#01234c' }}>
                    Best PU Colleges in Bangalore for Academic Excellence
                </Typography>
                <Typography variant="body1" sx={{ fontSize: { xs: '16px', md: '20px' }, fontFamily: 'serif', mt: 2, textAlign: 'justify' }}>
                    Some of the best Pre-University (PU) colleges in India may be found in Bangalore, which is referred to as the Silicon Valley of India. These educational institutions provide students with a strong academic foundation, cutting-edge teaching strategies & a variety of extracurricular activities that support their overall development.
                </Typography>
                <Box sx={{ flexGrow: 1, textAlign: 'left', mt: 3 }}>
                    {/* Title and Subtitle */}
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 'bold',
                            mb: 2,
                            color: 'black',
                            fontSize: { md: '23px', sm: '20px', xs: '18px' },
                            textAlign: 'left',
                        }}
                    >
                        Bangalore's PU Colleges: Why Choose Them?
                    </Typography>

                    {/* Card Grid with Animation */}
                    <Grid container spacing={4} justifyContent="center" alignItems="center">
                        {cardData.map((card, index) => (
                            <Grid item xs={12} sm={6} md={4} key={index}>
                                <Box sx={{ textAlign: 'center' }}>
                                    {/* Animated Card */}
                                    <motion.div
                                        whileHover={{
                                            scale: 1.05, // Slightly scale up on hover
                                            boxShadow: '0 8px 15px rgba(0, 0, 0, 0.2)', // Add shadow on hover
                                            transition: { duration: 0.3 },
                                        }}
                                        whileTap={{
                                            scale: 0.98, // Scale down on tap (click)
                                            transition: { duration: 0.2 },
                                        }}
                                    >
                                        <Card
                                            sx={{
                                                boxShadow: 0,
                                                borderRadius: '10px',
                                                border: '2px solid #01234c',
                                            }}
                                        >
                                            <CardContent>
                                                <Typography
                                                    variant="h6"
                                                    sx={{
                                                        fontWeight: 600,
                                                        letterSpacing: 1,
                                                        mt: 1,
                                                        height: { md: '30px', sm: '40px', xs: '50px' },
                                                    }}
                                                >
                                                    {card.text}
                                                </Typography>
                                                <Typography
                                                    variant="body1"
                                                    sx={{
                                                        mt: 1,
                                                        height: { md: '70px', sm: '90px', xs: '90px' },
                                                    }}
                                                >
                                                    {card.description}
                                                </Typography>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
                <Typography variant="h4" sx={{ fontSize: { xs: '18px', md: '23px' }, fontWeight: 600, fontFamily: 'serif', mt: 4, }}>
                    Here are some of the top institutions for science
                </Typography>
            </Grid>

            {/* College List */}
            <Grid container spacing={4} sx={{ px: { xs: 2, md: 2 }, py: { xs: 2, md: 6 }, }}>
                {colleges.map((college, index) => (
                    <Grid item xs={12} key={index} >
                        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', mt: -2, boxShadow: 8 }}>

                            <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', }} onClick={() => handleViewMoreClick(college.path)}>
                                <Typography variant="h2" sx={{ fontSize: { xs: '18px', md: '20px' }, fontWeight: 600, color: '#0076d7', cursor: 'pointer' }} onClick={() => handleViewMoreClick(college.path)}>
                                    {college.name}
                                </Typography>
                                <Typography variant="body2" sx={{ fontSize: { xs: '14px', md: '16px' }, mt: 2, cursor: 'pointer' }} onClick={() => handleViewMoreClick(college.path)}>
                                    <LocationOnIcon sx={{ fontSize: '15px' }} /> {college.location}
                                </Typography>
                                <Typography variant="body2" sx={{ fontSize: { xs: '14px', md: '16px' }, mt: 2, cursor: 'pointer' }} onClick={() => handleViewMoreClick(college.path)}>
                                    {college.description}
                                </Typography>
                                {/* <Button
                                    variant="contained"
                                    sx={{
                                        mt: 2,
                                        backgroundColor: '#61819a',
                                        color: '#fff',
                                        fontSize: { xs: '14px', md: '16px' },
                                        fontWeight: 600,
                                        borderRadius: '20px',
                                        textTransform: 'none'
                                    }}
                                    onClick={() => handleViewMoreClick(college.path)}
                                >
                                    Know More
                                </Button> */}
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%', }}>
                <Button
                    variant="contained"
                    sx={{
                        backgroundColor: '#2b8cb5',
                        borderRadius: '40px',
                        fontWeight: 600,
                        textTransform: 'none',
                        fontSize: { xs: '16px', md: '18px' },
                        px: { xs: 3, md: 2 },
                        py: { xs: 1, md: 1 },
                        mt: -5,
                        mb: 2
                    }}
                    onClick={() => window.location.href = 'https://www.getmycollege.com/colleges/top-pu-colleges-in-bangalore'}
                >
                    Explore More
                </Button>
            </Box>
        </Grid>
    );
};

export default Aboutb;