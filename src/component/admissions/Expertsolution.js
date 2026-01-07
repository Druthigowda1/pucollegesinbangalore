import { Grid, Button, TextField, Typography, MenuItem } from '@mui/material';
import React, { useState } from 'react';

const Expertsolution = () => {
  const [college, setCollege] = useState("");

  const handleCollegeChange = (event) => {
    setCollege(event.target.value);
  };

  return (
    <Grid container sx={{ backgroundColor: '#f0f4f7', minHeight: '50vh', padding: 3 }}>
      {/* Left Section */}
      <Grid item xs={12} md={6} sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 2 }}>
        <Typography variant="h3" sx={{ mb: 2, fontSize: { xs: '1.8rem', md: '2.5rem' }, fontWeight: 600 }}>
          If you’re Confused? don’t worry! We will Help You
        </Typography>
        <Typography variant="body1" sx={{ fontSize: { xs: '0.9rem', md: '1rem' }, color: '#555' }}>
          Are you looking for admissions to pursue higher education at a top college, but need guidance? Reach out to our Admission Experts Now!
        </Typography>
      </Grid>

      {/* Right Section */}
      <Grid item xs={12} md={6} sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mt: { xs: 4, md: 0 } }}>
        <form
          style={{
            width: '100%',
            maxWidth: '400px',
            padding: '20px',
            borderRadius: '8px',
          }}
        >
          <Typography
            variant="h6"
            sx={{
              color: 'black',
              mb: 2,
              fontWeight: 600,
              textAlign: 'center',
              fontSize: { xs: '1rem', md: '1.25rem' },
            }}
          >
            Connect with Our Expert Now!
          </Typography>

          {/* Name Field */}
          <TextField
            label="Full Name"
            variant="outlined"
            fullWidth
            sx={{ mb: 2 }}
            size="small"
          />

          {/* Phone Field */}
          <TextField
            label="Phone Number"
            variant="outlined"
            fullWidth
            sx={{ mb: 2 }}
            size="small"
          />

          {/* Dropdown for College Selection */}
          <TextField
            select
            label="Select College"
            value={college}
            onChange={handleCollegeChange}
            fullWidth
            variant="outlined"
            sx={{ mb: 2 }}
            size="small"
            SelectProps={{
              MenuProps: {
                PaperProps: {
                  style: {
                    maxHeight: 200, // Set maximum height for the dropdown
                  },
                },
              },
            }}
          >
            <MenuItem value="St. Josephs Pre-Universtiy College">St. Josephs Pre-Universtiy College</MenuItem>
            <MenuItem value="Christ Junior College">Christ Junior College</MenuItem>
            <MenuItem value="RV Pre-University College">RV Pre-University College</MenuItem>
            <MenuItem value="Jyothy KV PU College">Jyothy KV PU College</MenuItem>
            <MenuItem value="Amc College">Amc College</MenuItem>
            <MenuItem value="National College, Basavanagudi">National College, Basavanagudi</MenuItem>
            <MenuItem value="Vivekananda PU College">Vivekananda PU College</MenuItem>
            <MenuItem value="Bgs International Residential Independent PU College">Bgs International Residential Independent PU College</MenuItem>
            <MenuItem value="SEA Composite PU College">SEA Composite PU College</MenuItem>
            <MenuItem value="Bishop Cotton Women's College">Bishop Cotton Women's College</MenuItem>
            <MenuItem value="M. S. Ramaiah Pre-University College">M. S. Ramaiah Pre-University College</MenuItem>
            <MenuItem value="Sree Chaitanya Junior College">Sree Chaitanya Junior College</MenuItem>
          </TextField>

          {/* Message Field */}
          <TextField
            label="Message"
            variant="outlined"
            fullWidth
            sx={{ mb: 2 }}
            size="small"
            multiline
            rows={2}
          />

          <Button
            variant="contained"
            sx={{
              background: '#2D2920',
              mt: 1,
              fontSize: '16px',
              textTransform: 'none',
              '&:hover': { background: '#1e1c17' },
            }}
            fullWidth
          >
            Submit
          </Button>
        </form>
      </Grid>
    </Grid>
  );
};

export default Expertsolution;
