import { Grid, Typography, Box, Button } from '@mui/material';
import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import image from '../images/about-us.png';

const Whyus = () => {
  return (
    <Grid
      container
      sx={{
        height: { md: '60vh', xs: '120vh', sm: '80vh' },
        padding: { xs: 3, md: 4 },
        alignItems: 'center',
        gap: { xs: 2, md: 6 },
      }}
    >
      {/* Image Section */}
      <Grid
        item
        xs={12}
        md={5}
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          mt: { md: 0, sm: 0, xs: 0 },

        }}
      >
        <img
          src={image}
          alt="PU Colleges"
          style={{
            width: '80%',
            // width: '500px',
            height: 'auto',
            // objectFit: 'cover',
            borderRadius: '10px',
          }}
        />
      </Grid>
      {/* Text Section */}
      <Grid
        item
        xs={12}
        md={6}
        sx={{
          color: 'black',
          textAlign: { xs: 'center', md: 'left' },
          p: 3
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: 600,
            marginBottom: 2,
            color: '#01234c',
            fontSize: { xs: '24px', md: '30px' },
          }}
        >
          About Our PU Colleges
        </Typography>
        <Typography
          variant="body1"
          sx={{
            lineHeight: 1.8,
            margin: { xs: '0 auto', md: 0 },
            fontSize: { xs: '16px', md: '18px' },
          }}
        >
          Some of the best Pre-University (PU) institutes in Bangalore provide students with a solid basis for their academic and professional goals. These universities are well known for their first-rate facilities, dedicated faculty, and comprehensive approach to learning. These schools educate students for competitive exams and life after school by emphasizing academics, extracurricular activities, and personal growth.
        </Typography>

        <Button
          variant="contained"
          sx={{
            mt: 3,
            backgroundColor: '#2b8cb5',
            textTransform: 'none',
            fontSize: { xs: '16px', md: '20px' },
            borderRadius: '40px',
          }}
          onClick={() =>
            window.location.href = 'https://www.getmycollege.com/colleges/top-pu-colleges-in-bangalore'
          }
        >
          Know More
        </Button>
      </Grid>


    </Grid>
  );
};

export default Whyus;
