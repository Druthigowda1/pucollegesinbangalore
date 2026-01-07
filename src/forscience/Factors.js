import React from 'react';
import { Grid, Typography, Box, Card, CardContent } from '@mui/material';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { styled } from 'styled-components';

const testimonials = [
    {
        name: 'Academic Reputation',
        testimonial: "Check the college's board results, rankings, and alumni success."
    },
    {
        name: 'Knowledge of the Faculty',
        testimonial: 'Examine the credentials and background of the instructors.'
    },
    {
        name: 'Infrastructure and Facilities',
        testimonial: 'Ensure access to modern labs, libraries, and learning resources.'
    },
    {
        name: 'Location and Accessibility',
        testimonial: 'Opt for a college that is conveniently located.'
    },
    {
        name: 'Extracurricular Opportunities',
        testimonial: 'Look for colleges that encourage participation in sports, arts, and cultural events.'
    },
];

const robosettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
        {
            breakpoint: 960,
            settings: {
                slidesToShow: 2,
            },
        },
        {
            breakpoint: 600,
            settings: {
                slidesToShow: 1,
            },
        },
    ],
};

const RoboSlider = styled(Slider)({
    '& .slick-prev, & .slick-next': {
        zIndex: 1,
        width: 30,
        height: 30,
        color: '#01234c',
        '&:before': {
            fontSize: 30,
            color: '#01234c',
        },
    },
    '& .slick-prev': {
        left: -10,
        top: '50%',
        transform: 'translateY(-50%)',
    },
    '& .slick-next': {
        right: -10,
        top: '50%',
        transform: 'translateY(-50%)',
    },
});

const Customer = () => {
    return (
        <Box
            style={{
                padding: '40px',
                height: { md: '50vh', sm: '10vh' },
                borderBottom: '1px solid #ccc',
                background: '#fafaf7',
                color: 'black',
            }}
        >
            <Grid
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingBottom: { xs: '0', sm: '10px', md: '20px' },
                }}
            >
                <Grid
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#01234c', fontFamily: 'serif', fontSize: { xs: '24px', md: '32px' } }}>

                        Key Factors to Consider When Choosing a PU College
                    </Typography>
                </Grid>
            </Grid>

            {/* Carousel with Cards */}
            <Grid container spacing={2} >
                <Grid item xs={12} sx={{ p: 5, mr: { sm: 2, xs: 3 }, ml: { sm: 2, xs: 2 } }}>
                    <RoboSlider {...robosettings}>
                        {testimonials.map((testimonial, index) => (
                            <div key={index}>
                                <Card
                                    sx={{
                                        height: '240px', // Increased height
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'center',
                                        boxShadow: 3,
                                        borderRadius: '8px',
                                        margin: '10px', // Added margin for spacing
                                        backgroundColor: 'white',
                                        padding: '20px',

                                    }}
                                >
                                    <CardContent sx={{ paddingBottom: 0 }}>
                                        <Typography
                                            variant="h3"
                                            sx={{
                                                fontWeight: 'bold',
                                                fontSize: '20px',
                                                color: 'black',
                                            }}
                                        >
                                            {testimonial.name}
                                        </Typography>
                                        <Typography
                                            variant="body1"
                                            sx={{
                                                fontSize: '16px',
                                                color: 'black',
                                                marginTop: '10px',
                                            }}
                                        >
                                            {testimonial.testimonial}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </div>
                        ))}
                    </RoboSlider>
                </Grid>
            </Grid>
        </Box>
    );
};

export default Customer;
