import React from 'react';
import { Box, Grid, Stack, Typography, Divider, useTheme, useMediaQuery, Link as MuiLink } from '@mui/material';
import YouTubeIcon from "@mui/icons-material/YouTube";
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import { Link } from "react-router-dom";

const Footer = () => {
    const theme = useTheme();
    const isTablet = useMediaQuery(theme.breakpoints.between('xs', 'sm', 'md'));

    return (
        <Grid sx={{ width: '100%' }}>
            <Box sx={{ backgroundColor: "#2b8cb5" }}>
                <Grid container sx={{ px: { xs: 3, sm: 5 }, py: 3, alignItems: "center", width: "100%", justifyContent: "space-between" }}>

                    {/* SN Info Systems Description */}
                    <Grid item md={3} xs={12} sm={6} sx={{ px: { md: 2, xs: 0 } }}>
                        <Typography sx={{ color: "#FFF", textAlign: "left", py: 2, fontSize: "30px", fontWeight: "bold", fontFamily: "Itim" }}>
                            SN Info Systems
                        </Typography>
                        <Stack sx={{ color: "#FFF", width: "100%", py: 2 }}>
                            <Typography variant="body1" sx={{ lineHeight: "25px", fontSize: "17px", textAlign: "justify" }}>
                                SN Info Systems is a dynamic technology solutions provider committed to delivering innovative IT services. We specialize in digital marketing, web development, software solutions, & IT consulting, helping businesses leverage the latest technology for growth.
                            </Typography>
                        </Stack>
                    </Grid>

                    {/* College Links */}
                    <Grid item md={3} xs={12} sm={6} sx={{ px: { md: 0, xs: 0, sm: 3 } }}>
                        <Typography variant="h6" sx={{ color: "#FFF", fontWeight: "bold", textAlign: "left", py: 2 }}>
                            TOP PU Colleges in Bangalore
                        </Typography>

                        <Stack sx={{ color: "#FFF", py: 2, gap: 1, cursor: 'pointer' }}>
                            {[
                                { text: "Best PU Colleges in Bangalore", path: "/best-pu-colleges-in-bangalore" },
                                { text: "Best PU Colleges in Bangalore for Science", path: "/best-pu-colleges-in-bangalore-for-science" },
                                { text: "Best Integrated PU Colleges in Bangalore", path: "/best-integrated-pu-colleges-in-bangalore" },
                                { text: "Best PU Colleges in Bangalore for Commerce", path: "/best-pu-colleges-in-bangalore-for-commerce" }
                            ].map((item) => (
                                <Typography key={item.text} variant="body1">
                                    <Link
                                        to={item.path}
                                        style={{ textDecoration: "none", color: "inherit" }}
                                        onMouseOver={(e) => (e.target.style.color = "#FFD700")}
                                        onMouseOut={(e) => (e.target.style.color = "inherit")}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        -- {item.text}
                                    </Link>
                                </Typography>
                            ))}
                        </Stack>
                    </Grid>

                    {/* Additional PU College Links */}
                    <Grid item md={3} xs={12} sm={6} sx={{ px: { md: 2, xs: 0, sm: 2 }, mt: { md: 5, xs: -3, sm: 0 } }}>
                        <Stack sx={{ color: "#FFF", py: 2, gap: 1, cursor: 'pointer' }}>
                            {[
                                { text: "Best Arts PU Colleges in Bangalore", path: "/best-arts-pu-colleges-in-bangalore" },
                                { text: "CBSE PU Colleges in Bangalore", path: "/cbse-pu-colleges-in-bangalore" },
                                { text: "Good PU Colleges in Bangalore", },
                                { text: "PU Schools in Bangalore", }
                            ].map((item) => (
                                <Typography key={item.text} variant="body1">
                                    <Link
                                        to={item.path}
                                        style={{ textDecoration: "none", color: "inherit" }}
                                        onMouseOver={(e) => (e.target.style.color = "#FFD700")}
                                        onMouseOut={(e) => (e.target.style.color = "inherit")}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        -- {item.text}
                                    </Link>
                                </Typography>
                            ))}
                        </Stack>
                    </Grid>

                    {/* Contact Us */}
                    <Grid item md={2} xs={12} sm={6} sx={{ px: { md: 0, xs: 0, sm: 2 }, mr: { md: 5, sm: 0, xs: 0 }, ml: { md: 0, sm: -5, xs: 0 } }}>
                        <Typography variant="h6" sx={{ color: "#FFF", fontWeight: "bold", textAlign: "left", py: 2 }}>
                            Contact Us
                        </Typography>
                        <Stack sx={{ color: "#FFF", py: 2, gap: 1 }}>
                            <Grid sx={{ display: "flex" }}>
                                <EmailIcon sx={{ mr: 2 }} />
                                <Typography variant="body1">
                                    <a href="mailto:admission@getmycollege.com" style={{ color: "white", textDecoration: "none" }}>
                                        admission@getmycollege.com
                                    </a>
                                </Typography>
                            </Grid>
                            <Grid sx={{ display: "flex" }}>
                                <LocalPhoneIcon sx={{ mr: 2 }} />
                                <Typography variant="body1">
                                    <a href="tel:+918867325152" style={{ color: "white", textDecoration: "none" }}>
                                        +91 88673 25152
                                    </a>
                                </Typography>
                            </Grid>
                            <Grid sx={{ display: "flex" }}>
                                <LocationOnIcon sx={{ mr: 2 }} />
                                <Typography variant="body1">
                                    SN Info Systems, Bangalore, Karnataka-560004
                                </Typography>
                            </Grid>
                        </Stack>
                    </Grid>
                </Grid>

                {/* Divider */}
                <Divider sx={{ backgroundColor: "#FFF", my: 2, mx: "auto", width: "100%" }} />

                {/* Copyright */}
                <Grid container justifyContent="center" alignItems="center" sx={{ px: { xs: 3, sm: 5 }, pb: 3, color: "#FFF" }}>
                    <Typography variant="body1" sx={{ fontSize: '20px', textAlign: 'center', fontWeight: 600 }}>
                        © 2024 SN Info Systems All Rights Reserved. Developed by Druthi Gowda
                    </Typography>
                </Grid>
            </Box>
        </Grid>
    );
}

export default Footer;
