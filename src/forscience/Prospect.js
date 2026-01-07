import React, { useState } from 'react';
import { Grid, Typography, Box } from '@mui/material';
import banner from '../images/banner-image.png'

const cards = [
  { number: '01', title: 'Higher Education Options', description: 'Engineering & Technology, Medical & Healthcare, Pure & Applied Sciences,Other Science-related Degrees' },
  { number: '02', title: 'Professional Courses & Competitive Exams', description: 'Engineering & Technical Careers, Medical & Healthcare Careers, Government & Research-based Careers' },
  { number: '03', title: 'Career Opportunities After PUC Science', description: 'Technical & IT Jobs, Healthcare & Paramedical Roles, Aviation & Defense, Other Science-related Careers' },
  // { number: '04', title: 'Time-Saving', description: 'Skip lengthy searches; find everything you need in one place' },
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
        // backgroundColor: '#e8eaeb',
        backgroundImage: `url(${banner})`,
        backgroundSize: 'cover',
        padding: { xs: 2, sm: 5 },
        textAlign: 'center',
        mb: 2,
      }}
    >
      <Grid item xs={12} >
        <Typography
          variant="h4"
          sx={{
            color: 'white',
            fontWeight: 'bold',
            marginBottom: { xs: 2, sm: 4 },
            fontSize: { xs: '30px', sm: '40px', md: '30px' },
          }}
        >
          Future Prospects After PUC in Science
        </Typography>
        <Typography variant='body1' sx={{ color: 'white', mt: -1 }}>
          Completing Pre-University (PUC) in Science opens up multiple career pathways in higher education, professional courses, and direct job opportunities.
        </Typography>
      </Grid>
      {cards.map((card, index) => (
        <Grid item xs={12} sm={6} md={4} key={index}>
          <Box
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={handleMouseLeave}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#2b8cb5',
              borderRadius: '10%',
              padding: { xs: 2, sm: 3 },
              height: { xs: '180px', sm: '200px', md: '150px' },
              // backdropFilter: 'blur(1px)',
              boxShadow: hoverIndex === index ? '0 8px 15px rgba(0, 0, 0, 0.3)' : '0 4px 10px rgba(0, 0, 0, 0.2)',
              transform: hoverIndex === index ? 'scale(1.05)' : 'scale(1)',
              transition: 'all 0.3s ease-in-out',
              marginBottom: { xs: 1, sm: 5 },
              border: '1px solid white',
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
              <Box sx={{ color: 'white', fontSize: { xs: '18px', sm: '20px' }, fontWeight: 800, height: '50px' }}>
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
