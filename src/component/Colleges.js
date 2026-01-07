import React, { useState } from 'react';
import { Card, CardContent, CardMedia, Typography, Grid, Box, Button } from '@mui/material';
import st from '../images/sent-joseph.avif';
import Christ from "../images/christ-college.jpg";
import msr from "../images/ms-rammaiha.jpg";
import rv from "../images/rv-college.jpg";
import Bangalore from "../images/bangalore-college.png";
import Jain from "../images/jain-pu-college.jpg";
import National from '../images/national-pu-college.jpg';
import Mallya from '../images/mallaya-pu-college.jpg';
import Vidyashilp from '../images/vidyashilp-pu-college.jpg';
import Bishop from '../images/bishop-pu-college.jpg';
import Kendriya from '../images/kendriya-pu-college.jpg';
import Chaitanya from '../images/chaitanya-pu-college.jpg';
import { ReactTyped } from 'react-typed';
import { useNavigate } from 'react-router-dom';

const colleges = [
  {
    name: "St. Joseph's Pre-University College",
    description: "A prestigious college offering both Science and Commerce streams with excellent academic results",
    imageUrl: st,
    path: 'https://www.getmycollege.com/college/bangalore/st-joseph-pu-college'

  },
  {
    name: "Christ Junior College",
    description: "Known for its high academic standards and vibrant campus life, offering Science, Commerce, and Humanities streams.",
    imageUrl: Christ,
    path: 'https://www.getmycollege.com/college/bangalore/christ-pu-college'
  },
  {
    name: "RV Pre-University College",
    description: "A reputed college offering Science and Commerce streams with a focus on holistic education.",
    imageUrl: rv,
    path: 'https://www.getmycollege.com/college/bangalore/rv-pu-college'
  },
  {
    name: "Jyothy KV PU College",
    description: "Known for its international curriculum and strong academic performance.",
    imageUrl: Bangalore,
    path: 'https://www.getmycollege.com/college/bangalore/jyothy-kv-pu-college'

  },
  {
    name: "Jain College",
    description: "Offers a wide range of streams, including Science, Commerce, and Arts, with a focus on overall development.",
    imageUrl: Jain,
    path: 'https://www.getmycollege.com/college/jain-university'
  },
  {
    name: "National College, Basavanagudi",
    description: "A well-established college offering Science and Commerce streams with excellent infrastructure and faculty.",
    imageUrl: National,
    path: 'https://www.getmycollege.com/college/bangalore/national-college-basavanagudi'
  },
  {
    name: "Vivekananda PU College",
    description: "Known for its international curriculum and strong focus on academics and extracurricular activities.",
    imageUrl: Mallya,
    path: 'https://www.getmycollege.com/college/bangalore/vivekananda-pu-college'
  },
  {
    name: "Bgs International Residential Independent PU College",
    description: "Offers high-quality education in both Science and Commerce streams with a strong focus on individual growth.",
    imageUrl: Vidyashilp,
    path: 'https://www.getmycollege.com/college/bangalore/bgs-international-residential-independent-pu-college'
  },
  {
    name: "SEA Composite PU College",
    description: "A central government school offering high-quality education and great results in the PUC exams.",
    imageUrl: Kendriya,
    path: 'https://www.getmycollege.com/college/bangalore/sea-composite-pu-college'
  },
  {
    name: "Bishop Cotton Women's College",
    description: "A well-regarded college offering Science and Commerce streams with a focus on academic excellence.",
    imageUrl: Bishop,
    path: 'https://www.getmycollege.com/college/bangalore/bishop-cotton-women-s-christian-college'
  },
  {
    name: "M. S. Ramaiah Pre-University College",
    description: "Offers a wide range of courses and is known for its strong academic performance and student-friendly environment.",
    imageUrl: msr,
    path: 'https://www.getmycollege.com/college/bangalore/ramaiah-composite-pre-university-college'
  },
  {
    name: "Sree Chaitanya Junior College",
    description: "Known for its academic rigor and consistent top performances in the PUC exams.",
    imageUrl: Chaitanya,
    path: 'https://www.getmycollege.com/college/bangalore/chaitanya-pu-college'
  }
];

const Colleges = () => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const navigate = useNavigate();

  const handleViewMoreClick = (path) => {
    if (path.startsWith('http')) {
      // For external links
      window.location.href = path;
    } else {
      // For internal routing
      navigate(path);
    }
  };
  return (
    <Box sx={{ padding: 2, mb: 6, mt: { md: 5, xs: 0, sm: 10 } }}>
      <Typography
        variant="h4"
        sx={{ textAlign: 'center', marginBottom: 4, fontWeight: 'bold' }}
      >
        < ReactTyped
          strings={["Explore PU Colleges in Bangalore"]}
          typeSpeed={60}
          backSpeed={50}
          loop
          style={{ color: '#01234c', fontWeight: 'bold', fontSize: '35px' }}
        />

      </Typography>
      <Grid container spacing={4}>
        {colleges.map((college, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardMedia
                component="img"
                height="140"
                image={college.imageUrl}
                alt={college.name}
              />
              <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <Typography variant="h2" component="div" sx={{ fontSize: '20px', fontWeight: 600 }}>
                  {college.name}
                </Typography>
                <Typography variant="body2" color="black">
                  {college.description}
                </Typography>
                <Button
                  variant="contained"
                  color="primary"
                  sx={{ marginTop: 2, backgroundColor: '#2b8cb5', color: '#fff', fontFamily: 'sans-serif', textTransform: 'none', fontSize: '18px', fontWeight: 600, borderRadius: '40px' }}
                  component="a"
                  // href="https://www.getmycollege.com/colleges" 
                  onClick={() => handleViewMoreClick(college.path)}
                >
                  Know More
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            width: '100%',
            mt: 4
          }}
        >
          <Button
            variant="contained"
            sx={{
              backgroundColor: '#2b8cb5',
              borderRadius: '40px',
              fontWeight: 600,
              textTransform: 'none', fontSize: '20px',
              px: 4,
              py: 1,
            }}
            onClick={() => window.location.href = 'https://www.getmycollege.com/colleges/top-pu-colleges-in-bangalore'}
          >
            Explore More
          </Button>
        </Box>
      </Grid>
    </Box>
  );
};

export default Colleges;
