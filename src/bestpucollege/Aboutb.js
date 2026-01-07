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
    "Jyothy Kendriya Vidyalaya: Known for its high academic standards and extracurricular opportunities, this college offers a nurturing environment for students.",
    "The Bangalore International School: Offers an international curriculum, combining modern teaching methods with a strong focus on student development.",
    "Vidyashilp Academy: Recognized for its consistent performance in academics, this school has a strong reputation for preparing students for top-tier higher education."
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
                    Best PU Colleges in Bangalore for Academic Excellence
                </Typography>
                <Typography variant="body1" sx={{ fontSize: { xs: '16px', md: '20px' }, fontFamily: 'serif', mt: 2, textAlign: 'justify' }}>
                    Bangalore is home to several top-tier PU (Pre-University) colleges that offer excellent academic programs and facilities. These colleges provide a wide range of courses including Science, Commerce & Arts to prepare students for competitive exams and higher education.
                </Typography>

                <Typography variant="h4" sx={{ fontSize: { xs: '18px', md: '22px' }, fontWeight: 600, fontFamily: 'serif', mt: 4, color: 'black' }}>
                    Why Pick a Bangalore PU College?
                </Typography>
                <Typography variant="body1" sx={{ fontSize: { xs: '16px', md: '20px' }, fontFamily: 'serif', mt: 2, textAlign: 'justify' }}>
                    Some of India's most prominent PU colleges, renowned for its top-notch facilities, knowledgeable teachers, and outstanding outcomes, are located in Bangalore. For students wishing to pursue further education or a professional job these universities offer a strong foundation. Bangalore offers something for everyone, regardless of your goals: getting into a prestigious university, passing tough tests like JEE and NEET, or creating a well-rounded educational experience.
                </Typography>
                <Typography variant="h4" sx={{ fontSize: { xs: '18px', md: '22px' }, fontWeight: 600, fontFamily: 'serif', mt: 4, color: 'black' }}>
                    Here are the Popular Institutions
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
                        p: { xs: '10px 30px ', md: '10px 20px' },
                    }}
                >
                    {/* Number Circle */}
                    <Grid item>
                        <Box
                            sx={{
                                width: 50,
                                height: 50,
                                borderRadius: '50%',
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
                            }}
                        >
                            {index + 1}
                        </Box>
                    </Grid>

                    {/* College Description */}
                    <Grid item xs>
                        <Typography variant="body1" sx={{ fontSize: { xs: '16px', md: '20px' }, fontFamily: 'serif', textAlign: 'justify' }}>
                            {college}
                        </Typography>
                    </Grid>
                </Grid>
            ))}
        </Grid>
    );
};

export default Aboutb;