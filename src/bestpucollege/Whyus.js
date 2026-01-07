import React, { useState, useEffect } from 'react';
import { Grid, Typography, Box, Divider } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import CampaignIcon from '@mui/icons-material/Campaign';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';

const cards = [
    { icon: <SchoolIcon />, title: 'Academic Excellence', description: 'Verify that the college has a track record of excellent academic achievement and provides challenging subject courses.' },
    { icon: <AssignmentIndIcon />, title: 'Faculty and Facilities ', description: 'Seek out knowledgeable instructors and a campus that is well-equipped with contemporary classrooms, libraries, and labs.' },
    { icon: <CampaignIcon />, title: 'Extracurricular Activities', description: 'Seek out chances in sports, the arts, and culture since holistic development is crucial.' },
    { icon: <AccountBalanceIcon />, title: 'Reputation and Alumni Success', description: 'You can network and discover professional chances by attending a college with accomplished alumni in your field of interest.' },
    { icon: <AccountBalanceIcon />, title: ' Location and Accessibility', description: "For convenience, think about attending a college near home or one in Bangalore's most prestigious educational district." },
];

const WhyChooseUs = () => {
    const [zoomIndex, setZoomIndex] = useState(0);

    // Auto Zoom In and Out Effect (Only for Icons)
    useEffect(() => {
        const interval = setInterval(() => {
            setZoomIndex((prevIndex) => (prevIndex + 1) % cards.length);
        }, 2000); // Change every 2 seconds
        return () => clearInterval(interval);
    }, []);

    return (
        <Grid
            container
            spacing={2} // Added spacing between grid items
            sx={{
                backgroundColor: '#2b8cb5',
                padding: { xs: 2, sm: 5 },
                textAlign: 'center',

            }}
        >
            <Grid item xs={12}>
                <Typography
                    variant="h4"
                    sx={{
                        color: 'white',
                        fontWeight: 'bold',
                        marginBottom: { xs: 2, sm: 4 },
                        fontSize: { xs: '30px', sm: '30px', md: '30px' },
                    }}
                >
                    Things to Take Into Account While Choosing a PU College
                </Typography>
                <Typography variant="body1" sx={{ color: 'white', mt: -2, fontSize: '18px' }}>
                    To guarantee the best fit, a number of variables should be taken into account while selecting a PU college
                </Typography>
            </Grid>
            {cards.map((card, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                    <Box
                        sx={{
                            position: 'relative',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: '#2b8cb5',
                            border: '5px solid white',
                            borderRadius: '10px',
                            padding: { xs: 3, sm: 4 }, // Increased padding inside the cards
                            height: { xs: '180px', sm: '220px', md: '150px' }, // Adjusted height for better spacing
                            marginBottom: { xs: 2, sm: 6, md: 3 }, // More spacing between rows

                        }}
                    >
                        {/* Icon Positioned on the Left Border with Zoom Effect */}
                        <Box
                            sx={{
                                position: 'absolute',
                                top: '50%',
                                left: '-35px',
                                transform: 'translateY(-50%)',
                                backgroundColor: 'white',
                                border: '10px solid white',
                                padding: '10px',
                                borderRadius: '50%'
                            }}
                        >
                            {/* <Box sx={{
                transform: zoomIndex === index ? 'scale(1.2)' : 'scale(1.0)', // Only zoom the icon
                transition: 'transform 0.8s ease-in-out',

              }}>{card.icon} </Box> */}
                        </Box>

                        <Typography sx={{ color: 'white', fontSize: { xs: '18px', sm: '20px' }, fontWeight: 800, textAlign: 'center' }}>
                            {card.title}
                        </Typography>
                        <Divider
                            sx={{
                                backgroundColor: '#fff',  // Navy blue color
                                width: { md: '50%', sm: '23%', xs: '60%' },  // Full width for separation
                                height: '1.5px',  // Slim divider
                                borderRadius: '1px',
                                margin: '5px 0'  // Space between points
                            }}
                        />
                        <Typography variant="body2" sx={{ color: 'white', fontSize: { xs: '16px', sm: '16px' }, textAlign: 'center' }}>
                            {card.description}
                        </Typography>
                    </Box>
                </Grid>
            ))}
        </Grid>
    );
};

export default WhyChooseUs;
