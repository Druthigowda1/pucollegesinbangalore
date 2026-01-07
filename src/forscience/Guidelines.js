import React from 'react';
import { Grid, Typography, Box, List, ListItem, ListItemText, Card, CardContent } from '@mui/material';
import { styled } from '@mui/system';

const numberStyles = [
    '#B0D0E9', '#BEE8A6', '#F8E58C', '#F5B68C', '#F59A9A', '#D9A5D9',
    '#A5D9D2', '#C5C5C5', '#A5866C', '#6A8ACB', '#5DAE49', '#E0528B'
];

const colleges = [
    {
        title: 'Robust Academic Structure',
        description: 'PU institutions in Bangalore have a meticulously planned curriculum that helps students get ready for competitive tests like CET, NEET, and JEE.'
    },
    {
        title: 'Experienced Faculty',
        description: 'The instructors have years of classroom teaching experience and industrial knowledge, making them extremely competent.'
    },
    {
        title: 'Modern Infrastructure',
        description: 'Well-appointed libraries, labs, and intelligent classrooms create stimulating learning environments.'
    },
    {
        title: 'Career Guidance & guidance',
        description: 'These universities offer professional guidance to assist students in selecting the best career pathways.'
    },
    {
        title: 'Exposure to Extracurricular Activities',
        description: "Cultural, artistic, and athletic events guarantee students' holistic growth."
    },
];

const NumberBadge = styled(Box)(({ index }) => ({
    width: 40,
    height: 40,
    borderRadius: '10px',
    backgroundColor: numberStyles[index % numberStyles.length],
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '22px',
    fontWeight: 'bold',
    fontFamily: 'cursive',
    position: 'relative',
    border: '1px solid white',
}));

const LargeCard = styled(Card)(({ theme }) => ({
    boxShadow: '4px 4px 10px rgba(0, 0, 0, 0.1)',
    borderRadius: '15px',
    padding: theme.spacing(3),
    backgroundColor: '#ffffff',
    border: '2px solid #01234c',
}));

const Whyus = () => {
    return (
        <Grid
            container
            spacing={3}
            sx={{
                backgroundColor: '#fcfcfc',
                height: 'auto',
                p: { xs: '20px', md: '40px 60px' },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
            }}
        >
            {/* Large Card */}
            <Grid item xs={12} sx={{ mb: 4, }}>
                <LargeCard>
                    <CardContent sx={{}}>
                        <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#01234c', fontFamily: 'serif', fontSize: { xs: '24px', md: '32px' } }}>
                            Choosing the Right PU College in Bangalore
                        </Typography>
                        <Typography variant="body1" sx={{ mt: 2, fontSize: { xs: '16px', md: '20px' } }}>
                            A comprehensive guide to help you select the best Pre-University (PU) College for your career aspirations.
                        </Typography>
                        <Grid container spacing={3} sx={{ mt: 2 }}>
                            {colleges.map((college, index) => (
                                <Grid item xs={12} sm={6} md={4} key={index} sx={{ p: { xs: '10px 0px', md: '10px', sm: '10px' }, ml: { xs: 1, md: 0, sm: 0 } }}>
                                    <Grid container alignItems="center" spacing={2} sx={{ border: '1px solid grey', backgroundColor: 'white', }}>
                                        <Grid item sx={{ mt: -15 }}>
                                            <NumberBadge index={index}>{index + 1}</NumberBadge>
                                        </Grid>
                                        <Grid item xs sx={{ justifyContent: 'center' }}>
                                            <Typography variant="h5" sx={{ fontSize: { xs: '18px', md: '22px' }, fontWeight: 600, fontFamily: 'serif', color: '#333', height: { md: '50px', sm: '50px' } }} >
                                                {college.title}
                                            </Typography>
                                            <Typography st sx={{ height: { md: '120px', sm: '100px', xs: '170px' }, fontSize: { xs: '16px', md: '18px', sm: '16px' }, }}>
                                                {college.description}

                                            </Typography>
                                        </Grid>
                                    </Grid>
                                </Grid>
                            ))}
                        </Grid>
                    </CardContent>
                </LargeCard>
            </Grid>

            {/* Why Choose Section */}

        </Grid >
    );
};

export default Whyus;
