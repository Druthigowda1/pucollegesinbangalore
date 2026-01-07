import { Grid, Typography, Box } from "@mui/material";
import React from "react";
import banner from "../../images/arts-image2.png";

const subjects = [
  {
    title: "Mass Communication & Journalism",
    points: [
      "Writing, reporting, and media production."

    ],
  },
  {
    title: "Fine Arts & Performing Arts",
    points: [
      "Music, dance, painting, theatre, and design."
    ],
  },
  {
    title: "Legal Studies",
    points: [
      "Basics of law, judiciary, and legal systems."
    ],
  },
  // {
  //     title: "Public Administration",
  //     points: [
  //       "Governance, policy-making, and administration"
  //     ],
  //   },
  {
    title: "Graphic Design & Creative Writing",
    points: [
      "For artistic and literary careers."
    ],
  },
];
const SubjectsList = () => {

  return (
    <Grid
      container
      sx={{
        height: { md: "65vh", sm: "90vh", xs: "110vh" },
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
          Optional & Additional Subjects
        </Typography>
      </Grid>
      {/* Image Section */}
      <Grid item xs={12} md={6} display="flex" justifyContent="center" sx={{ mt: { md: 0, sm: '0', xs: -8 }, }}>
        <img
          src={banner}
          alt="Science Stream"
          style={{ height: "70%", width: "70%", objectFit: "cover", }}
        />
      </Grid>

      {/* Text Section */}
      <Grid item xs={12} md={6} display="flex" flexDirection="column" alignItems="left" sx={{ mt: { md: -4, sm: -15, xs: -10 }, textAlign: { md: 'start', sm: 'center', xs: 'left' } }}>
        {subjects.map((subject, index) => (
          <div key={index}>
            <Typography variant="body1" fontWeight={500} sx={{ mt: 3, color: "#333", fontWeight: 600, fontSize: { md: "20px", xs: '16px', sm: '20px' } }}>
              {index + 1}. {subject.title}
            </Typography>
            {subject.points.map((point, i) => (
              <Typography key={i} variant="body2" fontWeight={400} sx={{ mt: 1, fontSize: { md: "18px", xs: '15px', sm: '18px' }, p: '0px 40px' }}>
                {point}
              </Typography>
            ))}
          </div>
        ))}
      </Grid>
    </Grid>
  );
};

export default SubjectsList;
