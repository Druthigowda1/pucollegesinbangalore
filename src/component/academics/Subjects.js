import { Grid, Typography, Box } from "@mui/material";
import React from "react";
import banner from "../../images/science-image2.jpg";

const subjects = [
  {
    title: "Medical (PCB - Physics, Chemistry, Biology)",
    points: [
      "Common career paths: Doctor (MBBS), Dentist (BDS), Pharmacist, Biotechnologist, Microbiologist, etc."

    ],
  },
  {
    title: "Non-Medical (PCM - Physics, Chemistry, Mathematics)",
    points: [
      "Common career paths: Engineer (B.Tech/B.E.), Architect, Data Scientist, Astronomer, etc."
    ],
  },
  {
    title: "PCMB (Physics, Chemistry, Mathematics, Biology)",
    points: [
      "A combination of both medical and non-medical subjects, offering flexibility in career choices."
    ],
  },
];
const SubjectsList = () => {

  return (
    <Grid
      container
      sx={{
        height: { md: "70vh", sm: "90vh", xs: "130vh" },
        p: "10px 20px",


      }}
    >
      <Grid item xs={12}>
        <Typography
          variant="h2"
          sx={{
            fontSize: { md: "36px", xs: "30px", sm: "32px" },
            fontWeight: 600,
            color: "#51567a",
            pb: 4,
            alignItems: "center", textAlign: "center"
          }}
        >
          Subjects in Science Stream
        </Typography>
      </Grid>
      {/* Image Section */}
      <Grid item xs={12} md={6} display="flex" justifyContent="center" sx={{ mt: { md: '0', sm: '0', xs: -8 } }}>
        <img
          src={banner}
          alt="Science Stream"
          style={{ height: "90%", width: "90%", objectFit: "cover", }}
        />
      </Grid>

      {/* Text Section */}
      <Grid item xs={12} md={6} display="flex" flexDirection="column" alignItems="left" textAlign='start'>
        {subjects.map((subject, index) => (
          <div key={index}>
            <Typography variant="body1" fontWeight={500} sx={{ mt: 3, color: "#333", fontWeight: 600, fontSize: { md: "20px", xs: '16px' } }}>
              {index + 1}. {subject.title}
            </Typography>
            {subject.points.map((point, i) => (
              <Typography key={i} variant="body2" fontWeight={400} sx={{ mt: 1, fontSize: { md: "18px", xs: '15px' } }}>
              --> {point}
              </Typography>
            ))}
          </div>
        ))}
      </Grid>
    </Grid>
  );
};

export default SubjectsList;
