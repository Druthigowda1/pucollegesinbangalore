import React from 'react';
import { Grid, Typography, Card, CardContent, Grow } from '@mui/material';
import { useTheme } from '@mui/material/styles';

const courseData = [
  { id: 1, title: 'Civil Services' },
  { id: 2, title: 'Law' },
  { id: 3, title: 'Teaching & Research' },
  { id: 4, title: 'Journalism & Media' },
  { id: 5, title: 'Fine Arts & Designing' },
  
];

const Courses = () => {
  const theme = useTheme();
  
  return (
    <Grid container sx={{ width: '100%', backgroundColor: '#e3e6e4', padding: '30px 0px', minHeight: {md:'35vh', sm:'30vh'}, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Typography
        variant="h2"
        sx={{
          color: '#51567a',
          textAlign: 'center',
          mb: 4,
          fontWeight: 600,
          fontFamily: 'Arial, sans-serif',
          fontSize: { xs: '24px', sm: '30px', md: '36px' },
        }}
      >
Popular Career Paths After Arts Stream      </Typography>

      <Grid container spacing={2} justifyContent="center" alignItems="center">
        {courseData.map((course, index) => (
          <Grow in={true} timeout={(index + 1) * 1000} key={course.id}>
            <Grid item xs={12} sm={3} md={2} lg={2} sx={{ display: 'flex', justifyContent: 'center' }}>
              <Card
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  borderRadius: '10px',
                  padding: 2,
                  height:{md:'80px', xs:'50px', sm:'60px'} ,
                  width: '200px',
                  backgroundColor: 'white',
                  boxShadow: 3,
                }}
              >
                <CardContent sx={{ width: '100%',  }}>
                  <Typography variant="h6" sx={{  fontFamily: 'inherit', fontSize: { xs: '15px', md: '18px' },  }}>
                    {course.title}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grow>
        ))}
      </Grid>
    </Grid>
  );
};

export default Courses;