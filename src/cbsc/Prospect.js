import { Grid, Typography, Box, Button, CardContent, Card, Divider } from '@mui/material';
import React from 'react';

import { useNavigate } from 'react-router-dom';


const courses = [
    {
        title: 'Core Subjects',
        description: [
            'For Science the syllabus includes Physics, Chemistry, Biology, and Mathematics (or Computer Science). It provides in-depth knowledge and prepares students for competitive exams like JEE or NEET.',
            'For Commerce, subjects like Accountancy, Business Studies, and Economics are core, focusing on the financial & economic aspects of business and industry.',

        ]
    },
    {
        title: 'Electives',
        description: [
            'CBSE allows students to choose electives based on their stream. Electives like Information Practices, Physical Education, Fine Arts, and Psychology are available across streams.'
        ]
    },
    {
        title: 'Assessment',
        description: [
            'The CBSE curriculum emphasizes both formative and summative assessments, focusing on practical learning, project work, and periodic evaluations, with board exams held at the end of Class 12',
        ]
    },
    {
        title: 'Holistic Development',
        description: [
            'The syllabus includes provisions for extracurricular activities, life skills, and environmental education, encouraging overall growth beyond academics.',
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
            <Divider
                sx={{
                    backgroundColor: '#01234c',  // Navy blue color
                    width: { md: '100%', sm: '100%', xs: '100%' },  // Full width for separation
                    height: '1.5px',  // Slim divider
                    borderRadius: '1px',
                    margin: '10px 0',  // Space between points
                    mt: -5
                }}
            />
            {/* Title Section */}
            <Grid item xs={12} textAlign="left" spacing={1}>
                <Typography variant="h2" sx={{ fontSize: { xs: '22px', md: '30px' }, fontWeight: 600, fontFamily: 'serif', color: '#01234c' }}>
                    Why Selecting CBSE PU Colleges in Bangalore
                </Typography>
                <Typography variant="body1" sx={{ fontSize: { xs: '18px', md: '20px' }, fontFamily: 'serif', mt: 2, textAlign: 'justify' }}>
                    Explore top CBSE PU colleges in Bangalore for your educational journey. Our platform offers comprehensive information about top universities that provide high-quality instruction a wide range of extracurricular activities & a well-rounded academic environment. Whether you’re looking for courses in science, commerce, or the arts & discover the best CBSE-affiliated colleges in Bangalore to set a strong foundation for your future.
                </Typography>
            </Grid>


            <Grid container spacing={1} p={4}>
                <Grid item xs={12}>
                    <Typography
                        variant="h2"
                        sx={{ fontSize: { xs: '22px', md: '30px' }, fontWeight: 600, fontFamily: 'serif', color: '#01234c', textAlign: 'left', mt: 2 }}
                    >
                        CBSE Streams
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
                    <Grid item xs={12} md={6} key={index} spacing={2}>
                        <Card sx={{ backgroundColor: 'white', boxShadow: 3, width: '90%', p: 3, height: '80%' }}>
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
                        </Card>
                    </Grid>
                ))}
            </Grid>


        </Grid >
    );
};

export default Aboutb;