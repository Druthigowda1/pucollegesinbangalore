import React, { useState } from 'react';
import { Grid, Typography, Box } from '@mui/material';
import banner from '../images/banner-image.png';

const cards = [
  { number: '01', title: 'Comprehensive Information', description: 'We provide detailed insights into the best Pre-University colleges in Bangalore, helping students make informed decisions.' },
  { number: '02', title: 'Expert Guidance', description: 'Our platform offers curated advice and recommendations to match student preferences and career goals.' },
  { number: '03', title: 'User-Friendly Interface', description: 'Easily compare colleges based on facilities, courses, faculty, and extracurricular activities.' },
  { number: '04', title: 'Time-Saving', description: 'Skip lengthy searches; find everything you need in one place.' },
];

const WhyChooseUs = () => {
  const [hoverIndex, setHoverIndex] = useState(null);

  const handleMouseEnter = (index) => setHoverIndex(index);
  const handleMouseLeave = () => setHoverIndex(null);

  return (
    <Grid
      container
      spacing={{ xs: 2, sm: 3, md: 4 }}
      sx={{
        backgroundImage: `url(${banner})`,
        backgroundSize: 'cover',
        padding: { xs: 2, sm: 5 },
        textAlign: 'center',
        mb: 2,
      }}
    >
      <Grid item xs={12}>
        <Typography
          variant="h4"
          sx={{
            color: 'white',
            fontWeight: 'bold',
            marginBottom: { xs: 2, sm: 4 },
            fontSize: { xs: '30px', sm: '40px', md: '30px' },
          }}
        >
          Why Choose Us
        </Typography>
      </Grid>
      {cards.map((card, index) => (
        <Grid item xs={12} sm={6} md={3} key={index}>
          <Box
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={handleMouseLeave}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              background: hoverIndex === index ? 'rgba(43, 140, 181, 0.8)' : 'rgba(43, 140, 181, 0.6)', // Adjust transparency
              borderRadius: '10px',
              padding: { xs: 2, sm: 3 },
              height: { xs: '180px', sm: '200px' },
              backdropFilter: 'blur(3px)', // Soft blur effect
              boxShadow: hoverIndex === index ? '0 8px 15px rgba(0, 0, 0, 0.3)' : '0 4px 10px rgba(0, 0, 0, 0.2)',
              transform: hoverIndex === index ? 'scale(1.05)' : 'scale(1)',
              transition: 'all 0.3s ease-in-out',
              marginBottom: { xs: 1, sm: 5 },
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: { xs: 1, sm: 2 },
              }}
            >
              <Box sx={{ color: 'white', fontSize: { xs: '18px', sm: '20px' }, fontWeight: 800 }}>
                {card.title}
              </Box>
            </Box>
            <Typography
              variant="body2"
              sx={{
                color: 'white',
                fontSize: { xs: '16px', sm: '16px' },
              }}
            >
              {card.description}
            </Typography>
          </Box>
        </Grid>
      ))}
    </Grid>
  );
};

export default WhyChooseUs;
