import React from 'react';
import { Grid, Typography, Box, List, ListItem, ListItemText } from '@mui/material';
import { styled } from '@mui/system';

const numberStyles = [
    '#B0D0E9', '#BEE8A6', '#F8E58C', '#F5B68C', '#F59A9A', '#D9A5D9',
    '#A5D9D2', '#C5C5C5', '#A5866C', '#6A8ACB', '#5DAE49', '#E0528B'
];

const colleges = [
    {
        title: 'Government PU Colleges',
        description: [
            'Run by the state government',
            'Affordable fees and accessible to all students',
            'Offer Science, Commerce, and Arts streams'
        ]
    },
    {
        title: 'Private PU Colleges',
        description: [
            'Privately owned and managed',
            'Higher fees but provide better infrastructure and faculty',
            'Focus on academic excellence and competitive exam coaching'
        ]
    },
    {
        title: 'Aided PU Colleges',
        description: [
            'Partially funded by the government but managed privately',
            'Moderate fees with good academic support',
            'Examples: National College, Basavanagudi'
        ]
    },
    {
        title: 'Integrated PU Colleges',
        description: [
            'Offer PU education along with coaching for competitive exams like JEE, NEET, CA, etc.',
            'Intense academic schedules and coaching-focused environment'
        ]
    },
    {
        title: 'Residential PU Colleges',
        description: [
            'Provide hostel facilities with full-time academic guidance',
            'Focused learning environment with extracurricular activities'
        ]
    },
    {
        title: 'Women’s PU Colleges',
        description: [
            'Exclusively for female students',
            'Empowerment-focused education with safe campus environments'
        ]
    }
];

const NumberCircle = styled(Box)(({ theme, index }) => ({
    width: 60,
    height: 60,
    borderRadius: '50%',
    backgroundColor: numberStyles[index % numberStyles.length],
    color: 'black',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '22px',
    fontWeight: 'bold',
    fontFamily: 'cursive',
    position: 'relative',
    boxShadow: '2px 2px 10px rgba(0, 0, 0, 0.2)',
}));

const CardBox = styled(Box)({
    border: '2px solid #ccc',
    borderRadius: '15px',
    padding: '20px',
    backgroundColor: '#fcfcfc',
    transition: 'transform 0.3s ease',
    '&:hover': {
        transform: 'scale(1.05)',
        // boxShadow: '4px 4px 15px rgba(0, 0, 0, 0.3)'
        boxShadow: 24,
    }
});

const Whyus = () => {
    return (
        <Grid
            container
            spacing={3}
            sx={{
                backgroundColor: 'white',
                minHeight: '70vh',
                p: { xs: '20px', md: '40px 60px' },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
            }}
        >
            <Grid item xs={12} textAlign="left">
                <Typography variant="h2" sx={{ fontSize: { xs: '22px', md: '30px' }, fontWeight: 600, fontFamily: 'serif', color: '#01234c' }}>
                    Types of PU Institutes
                </Typography>
                <Typography variant="body1" sx={{ fontSize: { xs: '16px', md: '20px' }, fontFamily: 'serif', mt: 2, textAlign: 'justify' }}>
                    PU (Pre-University) institutes in India, especially in Karnataka, offer education for students after Class 10 (SSLC) and prepare them for undergraduate programs. These institutes can be categorized into different types based on their curriculum, ownership, & focus areas.
                </Typography>
                <Typography variant="h4" sx={{ fontSize: { xs: '18px', md: '22px' }, fontWeight: 600, fontFamily: 'serif', mt: 4, color: 'black' }}>
                    Here are the main types
                </Typography>
            </Grid>

            <Grid container spacing={1} sx={{ mt: { md: 2, sm: 0 }, ml: { xs: 1, md: 0, sm: 2 }, p: 2 }}>
                {colleges.map((college, index) => (
                    <Grid item xs={12} sm={4} key={index} sx={{ p: { xs: '10px 30px', md: '20px' } }}>
                        <CardBox sx={{ height: '80%' }}>
                            <Typography variant="h5" sx={{ fontSize: { xs: '18px', md: '22px' }, fontWeight: 600, fontFamily: 'serif', color: '#333', mb: 1 }}>
                                {college.title}
                            </Typography>
                            <List>
                                {college.description.map((point, i) => (
                                    <ListItem key={i} sx={{ p: 0 }}>
                                        <ListItemText primary={`• ${point}`} sx={{ fontSize: { xs: '14px', md: '18px' }, fontFamily: 'serif' }} />
                                    </ListItem>
                                ))}
                            </List>
                        </CardBox>
                    </Grid>
                ))}
            </Grid>
        </Grid>
    );
}

export default Whyus;
