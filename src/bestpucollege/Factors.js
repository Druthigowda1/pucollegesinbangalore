import React from 'react';
import { Grid, Card, CardContent, Typography, Box } from '@mui/material';

const cardData = [
  { text: 'Academic Excellence', description: 'Verify that the college has a track record of excellent academic achievement and provides challenging subject courses.' },
  { text: 'Faculty and Facilities', description: 'Seek out knowledgeable instructors and a campus that is well-equipped with contemporary classrooms, libraries, and labs.' },
  { text: 'Extracurricular Activities', description: 'Seek out chances in sports, the arts, and culture since holistic development is crucial.' },
  { text: 'Reputation and Alumni', description: 'You can network and discover professional chances by attending a college with accomplished alumni in your field of interest.' },
  { text: 'Location and Accessibility', description: "For convenience, think about attending a college near home or one in Bangalore's most prestigious educational district." },
];

const Factors = () => {
  return (
    <Box sx={{ flexGrow: 1, padding: 4, textAlign: 'center' }}>
      {/* Title and Subtitle */}
      <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2, color: '#01234c', mt: -5, fontSize: { md: '30px', sm: '25px', xs: '21px' } }}>
        Important Factors to Consider
      </Typography>
      <Typography variant="subtitle1" sx={{ mb: 4, color: 'text.secondary' }}>
        Key aspects that can help you make an informed decision about your college selection.
      </Typography>

      {/* Card Grid */}
      <Grid container spacing={4} justifyContent="center" alignItems="center">
        {cardData.map((card, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Box sx={{ textAlign: 'center' }}>
              <Card sx={{ boxShadow: 0, borderRadius: '10px', border: '2px solid #01234c', }}>
                <CardContent >
                  <Typography variant="h6" sx={{ fontWeight: 600, letterSpacing: 1, mt: 1, height: { md: '30px', sm: '40px', xs: '50px' } }}>
                    {card.text}
                  </Typography>
                  <Typography variant="body1" sx={{ mt: 1, height: { md: '70px', sm: '90px', xs: '90px' } }}>
                    {card.description}
                  </Typography>
                </CardContent>
              </Card>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Factors;
