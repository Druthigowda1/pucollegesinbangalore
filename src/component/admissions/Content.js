import React, { useState } from 'react';
import { Grid, Card, CardContent, Typography } from '@mui/material';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import ReviewsIcon from '@mui/icons-material/Reviews';
import VerifiedIcon from '@mui/icons-material/Verified';
import PermDataSettingIcon from '@mui/icons-material/PermDataSetting';

const Content = () => {
  const [selectedCard, setSelectedCard] = useState(null);

//   const handleCardClick = (index) => {
//     setSelectedCard(index === selectedCard ? null : index); // Toggle selection
//   };

  const cardData = [
    { title: 'SCIENCE', icon: <SupportAgentIcon sx={{ mr: 2 }} /> },
    { title: 'COMMERCE', icon: <ReviewsIcon sx={{ mr: 2 }} /> },
    { title: 'ARTS', icon: <VerifiedIcon sx={{ mr: 2 }} /> },
    
  ];

  return (
    <Grid
      container
      sx={{
        height: { xs: 'auto', sm: '50vh', md: '65vh' }, // Adjust height for all versions
        padding: { xs: 2, sm: 3, md: '0px 100px' },
        alignItems: 'center',
        justifyContent: 'center',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        mt: { md: -4, xs: -2, sm: 0 },
      }}
    >
      {/* Title Section */}
      <Grid item xs={12} sx={{ lineHeight: 1.2, mt: { md: 0, xs: 3 }, mb: { md: -8, xs: 0 } }}>
        <Typography
          variant="h4"
          sx={{
            fontSize: { xs: '20px', sm: '24px', md: '30px' },
            fontWeight: 600,
            textAlign: 'center',
            color: 'black',
          }}
        >
          Get Admission in  PU Colleges in Bangalore 
        </Typography>
      </Grid>

      {/* Quote Section */}
      <Grid container spacing={2} sx={{ flexDirection: { xs: 'column', sm: 'row' }, mt: { xs: 0, sm: -5, md: -10 } }}>
        <Grid item xs={12} sx={{ lineHeight: 1.8, mb: 2, textAlign: 'center' }}>
          <Typography
            sx={{
              color: 'black',
              fontSize: { xs: '14px', sm: '16px', md: '20px' },
              padding: { xs: 1, sm: 2 },
            }}
          >
            <FormatQuoteIcon sx={{ color: '#7a4675' }} />
            Choosing the  PU colleges in Bangalore ensures access to quality education, experienced faculty, and state-of-the-art facilities. These institutions provide a strong academic foundation, preparing students for prestigious universities and successful careers in various fields.
            <FormatQuoteIcon sx={{ color: '#7a4675', mt: -1 }} />
          </Typography>
        </Grid>

        {/* Cards Section */}
        {cardData.map((card, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card
              sx={{
                width: '100%',
                height: { xs: '70px', sm: '100px', md: '100px' }, // Adjust card height
                backgroundColor: selectedCard === index ? '#474a48' : '#f2f2ed',
                color: selectedCard === index ? '#fff' : 'text.primary',
                cursor: 'pointer',
                border: selectedCard === index ? 'none' : '1px solid #ddd',
                transition: '0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                '&:hover': {
                  backgroundColor: '#2b5a63', // Change background color on hover
                  color: '#FFF', // Change text color on hover
                  transform: 'scale(1.02)', // Slightly enlarge the card on hover
                },
              }}
            //   onClick={() => handleCardClick(index)}
            >
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontSize: { xs: '12px', sm: '14px', md: '16px' },
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {card.title}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Grid>
  );
};

export default Content;
