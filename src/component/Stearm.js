import React, { useState } from 'react';
import { Grid, Card, CardContent, Typography, Box } from '@mui/material';

const names = ["Science", "Commerce", "Arts"];
const messages = [
  "Focuses on physics, chemistry, math, and biology for careers in engineering, medicine, and technology.",
  "Covers accountancy, business, and economics for careers in finance, management, and entrepreneurship.",
  "Offers subjects like history, psychology, and sociology, leading to careers in humanities and social sciences.",
];
const pointsList = [
  ["Physics, Chemistry, Math, Biology", "Engineering and Medicine prep", "Research opportunities"],
  ["Accountancy, Business Studies, Economics", "Entrepreneurship and Finance Careers", "Global Business Skills"],
  ["History, Psychology, Sociology", "Creative Arts and Literature", "Social Science Research"],
];

const Cards = () => {
  const [activeCard, setActiveCard] = useState(null);

  const handleMouseEnter = (index) => setActiveCard(index);
  const handleMouseLeave = () => setActiveCard(null);

  return (
    <Grid
      container
      spacing={3}
      sx={{
        background: '#fff',
        padding: { xs: 3, sm: 4, md: 6 },
        height: { md: '45vh', xs: '110vh', sm: '60vh' },
        mb: 3
      }}
    >
      <Grid item xs={12}>
        <Typography
          variant="h2"
          align="center"
          sx={{ fontWeight: 600, color: '#01234c', fontSize: { xs: '30px', sm: '30px', md: '30px' }, mt: -3 }}
        >
          Popular Streams
        </Typography>
      </Grid>

      {names.map((name, index) => (
        <Grid item xs={12} sm={6} md={4} key={index}>
          <Box
            position="relative"
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={handleMouseLeave}
            sx={{
              perspective: '1000px', // Apply 3D perspective to the container
            }}
          >
            <Card
              sx={{
                background: '#f2f2ed',
                height: '200px',
                cursor: 'pointer',
                transformStyle: 'preserve-3d', // Preserve the 3D transformation
                transition: 'transform 0.5s ease-in-out', // Smooth transition for rotation
                transform: activeCard === index ? 'rotateY(180deg)' : 'rotateY(0deg)', // Rotate only when active
                position: 'relative',
                zIndex: activeCard === index ? 1 : 0, // Bring the card forward when active
              }}
            >
              <CardContent
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  //   backgroundImage: `url(${image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  transition: 'opacity 0.5s ease-in-out',
                  opacity: activeCard === index ? 0 : 1, // Fade out the front when active
                }}
              >
                <Typography
                  variant="h5"
                  align="center"
                  sx={{
                    fontWeight: 600,
                    fontSize: { xs: '20px', sm: '30px', md: '45px' },
                    color: '#31331a',
                    mb: 1,
                    textShadow: '2px 2px 4px rgba(0, 0, 0, 1.0)',
                  }}
                >
                  {names[index]}
                </Typography>
              </CardContent>

              {/* Back of the Card (Info Section) */}
              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: '#f9f9f9',
                  padding: 2,
                  opacity: activeCard === index ? 1 : 0, // Fade in when hovered
                  transform: 'rotateY(180deg)', // This is the back of the card
                  transition: 'opacity 0.5s ease-in-out', // Smooth fade-in transition
                  zIndex: activeCard === index ? 2 : 0, // Bring the back to the front
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: { xs: '1rem', sm: '1rem', md: '1.1rem' },
                    textAlign: 'left',
                  }}
                >
                  {messages[index]}
                </Typography>
                <ul>
                  {pointsList[index].map((point, i) => (
                    <li key={i}>
                      <Typography
                        variant="body2"
                        sx={{
                          fontSize: { xs: '0.9rem', sm: '1rem' },
                          color: '#555',
                        }}
                      >
                        {point}
                      </Typography>
                    </li>
                  ))}
                </ul>
              </Box>
            </Card>
          </Box>
        </Grid>
      ))}
    </Grid>
  );
};

export default Cards;
