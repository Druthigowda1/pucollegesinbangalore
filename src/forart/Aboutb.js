import { Grid, Typography, Box, Button, CardContent, Card, Divider } from '@mui/material';
import React from 'react';

import { useNavigate } from 'react-router-dom';
import LocationOnIcon from '@mui/icons-material/LocationOn';


const subjectCombinations = [
    { title: "History + Political Science + Sociology :", description: "Great for Civil Services, Law, and Research." },
    { title: "Psychology + Economics + Sociology :", description: "Ideal for careers in Human Resources, Counseling, and Social Work." },
    { title: "Journalism + Political Science + English :", description: "Best for careers in Media, Communication, and Public Relations." },
    { title: "Economics + Statistics + Mathematics :", description: "Suitable for Banking, Finance, and Data Analysis." }
];

const courses = [
    {
        title: 'History',
        description: [
            'Covers ancient, medieval, and modern history with a focus on global and Indian history.',
            'Helps in careers like civil services, archaeology, teaching, and research.',
            'Works well with subjects like Political Science, Economics, or Sociology.'
        ]
    },
    {
        title: 'Political Science',
        description: [
            'Studies government systems, international relations, and political ideologies.',
            'Beneficial for careers in law, civil services (IAS, IPS), and public policy.',
            'Often paired with History, Sociology, or Economics.'
        ]
    },
    {
        title: 'Sociology',
        description: [
            'Analyzes human behavior, social institutions, and cultural changes.',
            'Leads to careers in social work, NGOs, urban planning, and research.',
            'Pairs well with Political Science, Psychology, or Economics.',
        ]
    },
    {
        title: 'Psychology',
        description: [
            'Focuses on human mind, emotions, mental health, and behavior.',
            'Career opportunities in counseling, therapy, HR, education, and forensic psychology.',
            'Commonly studied alongside Sociology, Political Science, or Journalism.',
        ]
    },
    {
        title: 'Economics',
        description: [
            'Covers market structures, economic policies, and financial systems.',
            'Leads to careers in finance, banking, business analysis, and policymaking.',
            'Often paired with Statistics, Mathematics, or Political Science.'
        ]
    },
    {
        title: 'Journalism & Mass Communication',
        description: [
            'Teaches news writing, media ethics, photography, and digital journalism.',
            'Career paths include journalism, public relations, content creation, and digital marketing.',
            'Pairs well with English, Political Science, or Sociology.'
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
            spacing={4}
            sx={{
                backgroundColor: '#f5faf9',
                minHeight: '70vh',
                p: { xs: '20px ', md: '40px 60px' },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
            }}
        >
            {/* Title Section */}
            <Grid item xs={12} textAlign="left" spacing={1}>
                <Typography variant="h2" sx={{ fontSize: { xs: '22px', md: '30px' }, fontWeight: 600, fontFamily: 'serif', color: '#01234c' }}>
                    Best Arts PU Colleges in Bangalore
                </Typography>
                <Typography variant="body1" sx={{ fontSize: { xs: '18px', md: '22px' }, fontFamily: 'serif', mt: 2, textAlign: 'justify' }}>
                    A wide number of disciplines are offered by PU's (Pre-University) Arts stream, which offers a solid basis for professions in the humanities, social sciences, law, media, and creative industries. This is a thorough analysis of the top arts programs offered by Bangalore PU colleges.
                </Typography>
            </Grid>
            <Grid item xs={12} >
                <Typography variant="h2" sx={{ fontSize: { xs: '22px', md: '30px' }, fontWeight: 600, fontFamily: 'cursive', color: '#ff6f61' }}>
                    Top Subject Combinations in PU Arts
                </Typography>

                {subjectCombinations.map((combination, index) => (
                    <Typography
                        key={index}
                        variant="body1"
                        sx={{ fontSize: { xs: '18px', md: '22px' }, fontFamily: 'serif', mt: 2, textAlign: 'justify' }}
                    >
                        {index + 1}. <b>{combination.title} </b> {combination.description}
                    </Typography>
                ))}
            </Grid>

            <Grid container spacing={1} p={4}>
                <Grid item xs={12}>
                    <Typography
                        variant="h2"
                        sx={{ fontSize: { xs: '22px', md: '30px' }, fontWeight: 600, fontFamily: 'serif', color: '#01234c', textAlign: 'left', mt: 2 }}
                    >
                        Best Arts Courses in PU (Pre-University) – Bangalore
                    </Typography>
                </Grid>

                {courses.map((course, index) => (
                    <Grid item xs={12} md={6} key={index}>
                        <Typography
                            variant="h4"
                            sx={{ fontSize: { xs: '20px', md: '22px' }, fontWeight: 600, fontFamily: 'serif', mt: 2, textAlign: 'left', color: '#333' }}
                        >
                            {index + 1}. {course.title}
                        </Typography>
                        <Divider
                            sx={{
                                backgroundColor: '#01234c',  // Navy blue color
                                width: '90%',  // Full width for separation
                                height: '1.5px',  // Slim divider
                                borderRadius: '1px',
                                margin: '10px 0'  // Space between points
                            }}
                        />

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