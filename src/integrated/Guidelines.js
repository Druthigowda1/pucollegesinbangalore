import { Grid, Typography, Box } from '@mui/material';
import React from 'react';

const numberStyles = [
    { bg: '#B0D0E9', color: 'black' }, // Light blue
    { bg: '#BEE8A6', color: 'black' }, // Light green
    { bg: '#F8E58C', color: 'black' }, // Light yellow
    { bg: '#F5B68C', color: 'black' }, // Light orange
    { bg: '#F59A9A', color: 'black' }, // Light red
    { bg: '#D9A5D9', color: 'black' }, // Light purple
];

const colleges = [
    { title: "Time Efficiency –", description: "No need for separate tuition; both PU syllabus and entrance coaching are covered in one place." },
    { title: "Focused Learning –", description: "Structured curriculum designed to align with board exams and competitive exams simultaneously." },
    { title: "Experienced Faculty –", description: "Specialized teachers for subjects like Physics, Chemistry, and Mathematics/Biology." },
    { title: "Competitive Environment  –", description: "Peer interaction with like-minded students fosters motivation and better performance" },
    { title: "Regular Assessments –", description: "Weekly/monthly tests simulate real exam patterns, improving confidence and accuracy" },
    { title: "Stress Management –", description: "Balanced schedule reduces the pressure of juggling school and coaching separately." },
    { title: "Personalized Attention –", description: "Smaller batch sizes ensure better guidance and doubt-solving sessions" },
    { title: "Better Success Rate –", description: "Higher chances of cracking JEE, NEET, and CET with integrated preparation" },
    { title: "Cost-Effective–", description: "Saves on additional coaching class fees and commuting costs" },
    { title: "Strong Foundation –", description: "Develops conceptual clarity, essential for higher education in engineering or medicine." },
];

const Aboutb = () => {
    return (
        <Grid
            container
            spacing={3}
            sx={{
                backgroundColor: '#fff',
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
                    Benefits of Choosing Integrated PU Colleges in Bangalore
                </Typography>
                <Typography variant="body1" sx={{ fontSize: { xs: '16px', md: '20px' }, fontFamily: 'serif', mt: 2, textAlign: 'justify' }}>
                    Integrated PU colleges combine regular Pre-University (PU) education with coaching for competitive exams like JEE, NEET, and CET.
                </Typography>
                <Typography variant="h4" sx={{ fontSize: { xs: '18px', md: '22px' }, fontWeight: 600, fontFamily: 'serif', mt: 4, color: 'black' }}>
                    Here’s why they are a great choice
                </Typography>
            </Grid>

            {/* College List */}
            {colleges.map((college, index) => (
                <Grid
                    container
                    alignItems="center"
                    spacing={2}
                    key={index}
                    sx={{
                        mt: 2,
                        flexDirection: { xs: 'column', sm: 'row' },
                        textAlign: { xs: 'center', sm: 'left' },
                        p: { xs: '10px 30px ', md: '0px 10px' },
                    }}
                >
                    {/* Number Arrow */}
                    <Grid item>
                        <Box
                            sx={{
                                width: 60,
                                height: 25,
                                backgroundColor: numberStyles[index % numberStyles.length].bg,
                                color: numberStyles[index % numberStyles.length].color,
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                fontSize: '22px',
                                fontWeight: 'bold',
                                fontFamily: 'cursive',
                                boxShadow: '2px 2px 10px rgba(0, 0, 0, 0.2)',
                                mx: { xs: 'auto', sm: 0 },
                                position: 'relative',
                                borderRadius: '8px 0 0 8px',
                                paddingRight: '10px',
                            }}
                        >
                            {index + 1}
                            <Box
                                sx={{
                                    width: 0,
                                    height: 0,
                                    borderTop: '25px solid transparent',
                                    borderBottom: '25px solid transparent',
                                    borderLeft: '15px solid ' + numberStyles[index % numberStyles.length].bg,
                                    position: 'absolute',
                                    right: '-20px',
                                }}
                            />
                        </Box>
                    </Grid>

                    {/* College Description */}
                    <Grid item xs>
                        <Typography variant="body1" sx={{ fontSize: { xs: '16px', md: '20px' }, fontFamily: 'serif', textAlign: 'justify', ml: 2 }}>
                            <strong>{college.title}</strong>{college.description}
                        </Typography>
                    </Grid>
                </Grid>
            ))}
        </Grid>
    );
};

export default Aboutb;

