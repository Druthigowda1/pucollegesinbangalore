import { Grid, Typography } from "@mui/material";
import React from "react";
import banner from "../../images/commerce-image2.jpg";

const subjects = [
  {
    title: "Commerce with Maths",
    points: ["Best for CA, CFA, Actuarial Science, and Finance careers"],
  },
  {
    title: "Commerce with Computer Science",
    points: ["Ideal for FinTech, Data Analytics, and Digital Marketing."],
  },
  {
    title: "Commerce with Entrepreneurship",
    points: ["Helps in business development and startups."],
  },
];

const SubjectsList = () => {
  return (
    <Grid
      container
      sx={{
        height: { md: "60vh", sm: "85vh", xs: "100vh" },
        p: "10px 20px",
        mt: { md: 5, xs: 0, sm: 0 },
      }}
    >
      {/* Title */}
      <Grid item xs={12}>
        <Typography
          variant="h2"
          sx={{
            fontSize: { md: "36px", xs: "30px", sm: "32px" },
            fontWeight: 600,
            color: "#51567a",
            pb: 4,
            alignItems: "center",
            textAlign: "center",
            mt: { md: 0, sm: 10, xs: 0 }
          }}
        >
          Commerce with Additional Combinations
        </Typography>
      </Grid>

      {/* Image Section with Sparkline Effect */}
      <Grid item xs={12} md={6} display="flex" justifyContent="center">
        <img
          src={banner}
          alt="Science Stream"
          style={{
            height: "75%",
            width: "75%",
            objectFit: "cover",
            borderRadius: "10px",
            border: "3px solid transparent",
            boxShadow: "0 0 15px rgba(81, 86, 122, 0.8)",
            animation: "glow 1.5s infinite alternate",
          }}
        />
      </Grid>

      {/* Text Section */}
      <Grid
        item
        xs={12}
        md={6}
        display="flex"
        flexDirection="column"
        alignItems="left"
        textAlign="start"
        sx={{ mt: { md: "0", sm: -11, xs: -8 } }}
      >
        {subjects.map((subject, index) => (
          <div key={index}>
            <Typography
              variant="body1"
              fontWeight={500}
              sx={{
                mt: 3,
                color: "#333",
                fontWeight: 600,
                fontSize: { md: "20px", xs: "16px" },
              }}
            >
              {index + 1}. {subject.title}
            </Typography>
            {subject.points.map((point, i) => (
              <Typography
                key={i}
                variant="body2"
                fontWeight={400}
                sx={{ mt: 1, fontSize: { md: "18px", xs: "15px" } }}
              >
                → {point}
              </Typography>
            ))}
          </div>
        ))}
      </Grid>

      {/* Keyframes for Glow Effect */}
      <style>
        {`
          @keyframes glow {
            0% {
              box-shadow: 0 0 10px rgba(81, 86, 122, 0.8);
            }
            100% {
              box-shadow: 0 0 20px rgba(81, 86, 122, 1);
            }
          }
        `}
      </style>
    </Grid>
  );
};

export default SubjectsList;
