import { Grid, Typography, Box, Button, CardContent, Card, Divider } from '@mui/material';
import React from 'react';

import { useNavigate } from 'react-router-dom';


const courses = [
    {
        title: 'Science Stream',
        description: [
            'Focuses on subjects like Physics, Chemistry, Biology, Mathematics, & Computer Science.',
            'Ideal for students aiming to pursue careers in engineering, medicine, research, or technology.',

        ]
    },
    {
        title: 'Commerce Stream',
        description: [
            'Comprises courses in accounting, business studies, mathematics, and economics',
            'Suited for students aspiring to work in business, finance, economics, or management roles.',
        ]
    },
    {
        title: 'Sociology',
        description: [
            'Covers subjects such as History, Political Science, Geography, Psychology, Sociology, & Literature.',
            'Perfect for students interested in fields like law, journalism, public administration & creative arts.',
        ]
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
            spacing={1}
            sx={{
                backgroundColor: '#fff',
                minHeight: '70vh',
                p: { xs: '20px ', md: '30px 30px' },
                display: 'flex',
            }}
        >
            {/* Title Section */}
            <Grid item xs={12} textAlign="left" spacing={1}>
                <Typography variant="h2" sx={{ fontSize: { xs: '22px', md: '30px' }, fontWeight: 600, fontFamily: 'serif', color: '#01234c' }}>
                    CBSE PU Colleges in Bangalore
                </Typography>
                <Typography variant="body1" sx={{ fontSize: { xs: '18px', md: '22px' }, fontFamily: 'serif', mt: 2, textAlign: 'justify' }}>
                    Explore top CBSE PU colleges in Bangalore for your educational journey. Our platform offers comprehensive information about top universities that provide high-quality instruction a wide range of extracurricular activities & a well-rounded academic environment. Whether you’re looking for courses in science, commerce, or the arts & discover the best CBSE-affiliated colleges in Bangalore to set a strong foundation for your future.
                </Typography>
            </Grid>


            <Grid container spacing={1} p={4}>
                <Grid item xs={12}>
                    <Typography
                        variant="h2"
                        sx={{ fontSize: { xs: '22px', md: '30px' }, fontWeight: 600, fontFamily: 'serif', color: '#01234c', textAlign: 'left', mt: 2 }}
                    >
                        CBSC Streams
                    </Typography>
                    <Divider
                        sx={{
                            backgroundColor: '#01234c',  // Navy blue color
                            width: { md: '15%', sm: '23%', xs: '60%' },  // Full width for separation
                            height: '1.5px',  // Slim divider
                            borderRadius: '1px',
                            margin: '10px 0'  // Space between points
                        }}
                    />
                </Grid>

                {courses.map((course, index) => (
                    <Grid item xs={12} md={4} key={index}>
                        <Typography
                            variant="h4"
                            sx={{ fontSize: { xs: '20px', md: '22px' }, fontWeight: 600, fontFamily: 'serif', mt: 2, textAlign: 'left', color: '#333' }}
                        >
                            {index + 1}. {course.title}
                        </Typography>


                        <ul style={{ paddingLeft: '18px', marginTop: '8px' }}>
                            {course.description.map((point, idx) => (
                                <li key={idx} style={{ fontSize: '18px', fontFamily: 'serif', lineHeight: '2', color: 'black' }}>
                                    {point}
                                </li>
                            ))}
                        </ul>
                    </Grid>
                ))}
            </Grid>


        </Grid>
    );
};

export default Aboutb;