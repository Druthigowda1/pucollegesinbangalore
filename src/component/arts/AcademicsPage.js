import { Grid, Typography, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import React from 'react'
import { motion } from 'framer-motion'
import banner from '../../images/academics/arts-image1.png'

const borderAnimation = {
  background: [
    'linear-gradient(90deg, #00ffc8, #007bff)',
    'linear-gradient(90deg, #007bff, #4b0089)',
    'linear-gradient(90deg, #4b0082, #00ffc8)',
  ],
  transition: {
    duration: 10,
    repeat: Infinity,
    ease: 'linear'
  }
}

const benefits = [
  { text: 'Diverse Career Opportunities – Opens doors to careers in journalism, law, design, psychology, media, civil services, and more.' },
  { text: 'Enhances Creativity & Critical Thinking – Encourages creative expression and analytical skills, essential for problem-solving.' },
  { text: 'Wide Range of Subjects – Offers subjects like History, Political Science, Psychology, Sociology, Literature, and Fine Arts, catering to varied interests.' },
  { text: 'Opportunities for Further Studies – Provides pathways to higher education in humanities, law, management, and international studies.' },

];

const AcademicsPage = () => {
  return (
    <Grid container sx={{ height: { md: '65vh', xs: '130vh', sm: '70vh' }, p: '20px 30px', color: '#51567a' }}>
      <Grid item xs={12} md={7} sx={{ alignContent: 'center' }}>
        <Typography
          variant='h2'
          sx={{
            fontSize: { md: '36px', xs: '30px', sm: '32px' },
            fontWeight: 600,
            p: '20px 20px',
            color: '#51567a'
          }}
        >
          Benefits of Choosing the Arts Stream
        </Typography>
        <List>
          {benefits.map((benefit, index) => (
            <ListItem key={index}>
              <ListItemIcon>
                <CheckCircleIcon sx={{ color: '#4b87a6' }} />
              </ListItemIcon>
              <ListItemText
                sx={{
                  fontSize: { md: '20px', sm: '18px', xs: '16px' },
                  color: '#51567a'
                }}
                primary={benefit.text}
              />
            </ListItem>
          ))}
        </List>
      </Grid>
      <Grid item xs={12} md={5} sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative', mt: { md: 'none', sm: '-1', xs: '-25px' } }}>
        {/* Animated Border Background */}
        <motion.div
          style={{
            width: '79%',
            height: '79%',
            position: 'absolute',
            borderRadius: '10px',
            padding: '8px',
            backgroundSize: '40% 40%',
            zIndex: -3, // Keeps background behind the image
          }}
          animate={borderAnimation}
        />

        {/* Image Container */}
        <div style={{
          width: '80%',
          height: '80%',
          position: 'relative',
          overflow: 'hidden', // Ensures border effect stays behind image
          zIndex: 0, // Keeps image above the animated background
        }}>
          <img src={banner} style={{ width: '100%', height: '100%', borderRadius: '5px' }} />
        </div>
      </Grid>
    </Grid>
  )
}

export default AcademicsPage;
