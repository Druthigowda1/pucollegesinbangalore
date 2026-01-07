import React from 'react';
import { Grid, Typography, Card, CardContent, Grow } from '@mui/material';
import { useTheme } from '@mui/material/styles';

const courseData = [
  { id: 1, title: 'Computer Science' },
  { id: 2, title: 'Statistics' },
  { id: 3, title: 'Entrepreneurship' },
  { id: 4, title: 'Finance & Banking' },
  { id: 5, title: 'Legal Studies' },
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
       Optional Subjects in Commerce Stream
      </Typography>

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
                  height:{md:'85px', xs:'60px', sm:'70px'} ,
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