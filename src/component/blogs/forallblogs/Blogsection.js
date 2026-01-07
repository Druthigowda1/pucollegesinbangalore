import React, { useEffect, useState, useRef } from 'react';
import { Grid, Typography, Box, CardContent, Card, TextField, Button, LinearProgress, Divider, FormControl, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import st from '../../../images/Blog/st-joseph-pu-college-banner-image-940.jpg';
import stadmission from '../../../images/Blog/stadmission.png'
import mountb from '../../../images/Blog/mount.png';
import mountadm from '../../../images/Blog/mountadm.png'
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SchoolIcon from "@mui/icons-material/School";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import PeopleIcon from "@mui/icons-material/People";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import EmojiPeopleIcon from "@mui/icons-material/EmojiPeople"; // Satisfied Parents
import AutoStoriesIcon from "@mui/icons-material/AutoStories"; // Library Journals
import christ1 from '../../../images/Blog/christ.jpg';
import christadm from '../../../images/Blog/christadm.png';
import ssmrv1 from '../../../images/Blog/ssmrv.jpg';
import ssmrvadm from '../../../images/Blog/ssmrvadm.png'
import nmkrv1 from '../../../images/Blog/nmkrv.jpg';
import nmkrvadm from '../../../images/Blog/nmkrvadm.png';
import national from '../../../images/Blog/national.jpg';
import nationaladm from '../../../images/Blog/nationaladm.png';
import pes from '../../../images/Blog/pes.jpg';
import pesadm from '../../../images/Blog/pesadm.png';
import narayana from '../../../images/Blog/narayana.jpg';
import narayanaadm from '../../../images/Blog/narayanadm.png';
import bgs from '../../../images/Blog/bgs-pu-college.jpg';
import bgsadm from '../../../images/Blog/bgsadm.png';
import jnana from '../../../images/Blog/jnana.jpg';
import jnanaadm from '../../../images/Blog/jnanaadm.png';
import logo from '../../../images/Blog/icon-image.png'
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import RoomRoundedIcon from "@mui/icons-material/RoomRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";
import SendIcon from "@mui/icons-material/Send";
// import { apiList, invokeApi } from "../../../se

// st college
const data = [
    { icon: <SchoolIcon fontSize="large" />, value: "50,000+", label: "ALUMNI" },
    { icon: <MenuBookIcon fontSize="large" />, value: "13,000+", label: "LIBRARY BOOKS" },
    { icon: <PeopleIcon fontSize="large" />, value: "20+", label: "ACADEMIC DEPARTMENTS" },
    { icon: <PersonOutlineIcon fontSize="large" />, value: "130+", label: "TEACHING STAFF" },
    { icon: <EmojiPeopleIcon fontSize="large" />, value: "100%", label: "SATISFIED PARENTS" },
    { icon: <AutoStoriesIcon fontSize="large" />, value: "30+", label: "LIBRARY JOURNALS" },
];

// mount carmel
const mount = [
    { icon: <SchoolIcon fontSize="large" />, value: "10,000+", label: "ALUMNI" },
    { icon: <MenuBookIcon fontSize="large" />, value: "1,000+", label: "LIBRARY BOOKS" },
    { icon: <PeopleIcon fontSize="large" />, value: "10+", label: "ACADEMIC DEPARTMENTS" },
    { icon: <PersonOutlineIcon fontSize="large" />, value: "10+", label: "TEACHING STAFF" },
    { icon: <EmojiPeopleIcon fontSize="large" />, value: "100%", label: "SATISFIED PARENTS" },
    { icon: <AutoStoriesIcon fontSize="large" />, value: "30+", label: "LIBRARY JOURNALS" },
];

// Christ PU College
const christ = [
    { icon: <SchoolIcon fontSize="large" />, value: "15,000+", label: "ALUMNI" },
    { icon: <MenuBookIcon fontSize="large" />, value: "2,000+", label: "LIBRARY BOOKS" },
    { icon: <PeopleIcon fontSize="large" />, value: "15+", label: "ACADEMIC DEPARTMENTS" },
    { icon: <PersonOutlineIcon fontSize="large" />, value: "20+", label: "TEACHING STAFF" },
    { icon: <EmojiPeopleIcon fontSize="large" />, value: "98%", label: "SATISFIED PARENTS" },
    { icon: <AutoStoriesIcon fontSize="large" />, value: "40+", label: "LIBRARY JOURNALS" },
];

// SSMRV PU College
const ssmrv = [
    { icon: <SchoolIcon fontSize="large" />, value: "8,000+", label: "ALUMNI" },
    { icon: <MenuBookIcon fontSize="large" />, value: "1,500+", label: "LIBRARY BOOKS" },
    { icon: <PeopleIcon fontSize="large" />, value: "10+", label: "ACADEMIC DEPARTMENTS" },
    { icon: <PersonOutlineIcon fontSize="large" />, value: "12+", label: "TEACHING STAFF" },
    { icon: <EmojiPeopleIcon fontSize="large" />, value: "95%", label: "SATISFIED PARENTS" },
    { icon: <AutoStoriesIcon fontSize="large" />, value: "25+", label: "LIBRARY JOURNALS" },
];

// SSMRV PU College
const nmkrv = [
    { icon: <SchoolIcon fontSize="large" />, value: "7,500+", label: "ALUMNI" },
    { icon: <MenuBookIcon fontSize="large" />, value: "1,000+", label: "LIBRARY BOOKS" },
    { icon: <PeopleIcon fontSize="large" />, value: "10+", label: "ACADEMIC DEPARTMENTS" },
    { icon: <PersonOutlineIcon fontSize="large" />, value: "10+", label: "TEACHING STAFF" },
    { icon: <EmojiPeopleIcon fontSize="large" />, value: "95%", label: "SATISFIED PARENTS" },
    { icon: <AutoStoriesIcon fontSize="large" />, value: "30+", label: "LIBRARY JOURNALS" },
];

const Courses = () => {
    const navigate = useNavigate();

    const handleViewMoreClick = (path) => {
        if (path.startsWith('http')) {
            window.location.href = path;
        } else {
            navigate(path);
        }
    };

    const contentData = [
        { title: "Introduction", subPoints: [] },
        {
            title: "Top 10 PU Colleges in Bangalore",
            subPoints: [
                "St. Joseph’s Pre-University College",
                "Mount Carmel PU College",
                "Christ PU College",
                "SSMRV PU College",
                "NMKRV PU Colleges",
                "National PU Colleges",
                "Narayana PU Colleges",
                "Jnana Jyothi PU Colleges",
                "PES PU Colleges",
                "BGS PU Colleges",
            ]
        },
        { title: "Conclusion", subPoints: [] },
        { title: "FAQ's", subPoints: [] },
    ];
    const [scrollProgress, setScrollProgress] = useState(0);
    const contentRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (contentRef.current) {
                const { scrollTop, scrollHeight, clientHeight } = contentRef.current;
                const progress = (scrollTop / (scrollHeight - clientHeight)) * 100;
                setScrollProgress(progress);
            }
        };

        const contentElement = contentRef.current;
        if (contentElement) {
            contentElement.addEventListener('scroll', handleScroll);
        }

        return () => {
            if (contentElement) {
                contentElement.removeEventListener('scroll', handleScroll);
            }
        };
    }, []);


    return (
        <>


            <Grid container spacing={1} sx={{ width: '100vw', backgroundColor: '#fff', padding: '10px 20px', overflowX: 'hidden', mt: 2, marginBottom: 3, }}>
                {/* Fixed Full-Width Title Section */}
                <Grid item xs={12} sx={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100vw',
                    backgroundColor: '#4a7587',
                    zIndex: 10,
                    padding: '20px 10px',
                    boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
                    height: { md: '90px', xs: '70px' },
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    {/* <LinearProgress
                        variant="determinate"
                        value={scrollProgress}
                        sx={{
                            position: 'sticky',
                            bottom: 0,
                            left: 0,
                            width: '100%',
                            zIndex: 1000,
                        }}
                    /> */}
                    {/* Title in the center */}
                    <Typography variant="h2" sx={{ color: '#fff', fontWeight: 600, fontSize: { md: '28px', xs: '18px' }, textAlign: 'center', flexGrow: 1 }}>
                        Top 10 PU Colleges in Bangalore
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        {/* <img src={logo} alt="Logo" style={{ height: '50px', width: 'auto', marginRight: '10px' }} /> */}
                        <Avatar alt="College Logo" src={logo} />
                        <Typography variant="body1" sx={{ color: '#fff', fontSize: { md: '18px', xs: '14px' }, textAlign: 'right', pr: 2 }}>
                            Best Pre-University Colleges
                        </Typography>
                    </Box>



                </Grid>


                {/* Scrollable Content Below Title */}
                <Grid item xs={12} md={8} sx={{ fontFamily: 'cursive', textAlign: 'justify', marginTop: '10px' }}>
                    <Box
                        sx={{
                            // height: 'calc(100vh - 100px)', // Subtract the height of the title bar
                            overflowY: 'auto',
                            '&:hover': {
                                overflowY: 'scroll',
                            },
                            '&::-webkit-scrollbar': {
                                display: 'none',
                            },
                            msOverflowStyle: 'none',
                            scrollbarWidth: 'none',
                        }}
                    >

                        <Grid item xs={12} sx={{ mb: 2 }}>
                            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', padding: '10px', border: '1px solid #ccc', boxShadow: 3 }}>
                                <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', color: 'black' }}>

                                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                                        <Typography variant='h2' fontSize={'30px'} sx={{ fontWeight: 400 }}>
                                            Table of Content
                                        </Typography>

                                        {contentData.map((item, index) => (
                                            <React.Fragment key={index}>
                                                <Typography variant='body1' sx={{ textAlign: 'start', marginTop: '8px', fontWeight: 500, fontSize: { md: '18px', xs: '16px', sm: '16px' } }}>
                                                    {index + 1}. {item.title}
                                                </Typography>

                                                {item.subPoints.map((subPoint, subIndex) => (
                                                    <Typography
                                                        variant='body2'
                                                        sx={{ textAlign: 'start', marginLeft: '20px', marginTop: '4px' }}
                                                        key={subIndex}
                                                    >
                                                        {index + 1}.{subIndex + 1} {subPoint}
                                                    </Typography>
                                                ))}
                                            </React.Fragment>
                                        ))}
                                    </Box>
                                    <Typography variant='h2' fontSize={'30px'} sx={{ fontWeight: 600, mt: 3, fontSize: { md: '30px', xs: '25px' } }}>
                                        Top 10 PU Colleges in Bangalore – Your Guide to Quality Education
                                    </Typography>
                                    <Typography variant='h2' f sx={{ fontWeight: 600, mt: 3, fontSize: { md: '30px', xs: '25px' } }}>
                                        Introduction
                                    </Typography>
                                    <Typography variant='body1' sx={{ mt: 3, fontSize: { md: '18px', xs: '16px', sm: '16px' } }}>
                                        Bangalore is a hub for excellent educational institutions, & when it comes to pre-university courses (PUC), the city offers some of the top-rated colleges for Science, Commerce, and Arts. If you are looking to secure a place in one of the best colleges for PUC, here is a curated list of the <strong><a href="https://www.getmycollege.com/colleges/top-pu-colleges-in-bangalore" target="_blank" rel="noopener noreferrer" style={{ color: 'blue', textDecoration: 'underline' }}>Top 10 PU Colleges in Bangalore</a></strong>, which are known for their academic excellence, experienced faculty, and state-of-the-art facilities.
                                    </Typography>
                                    <Typography variant='h2' f sx={{ fontWeight: 600, mt: 3, fontSize: { md: '30px', xs: '25px' } }}>
                                        Top 10 best colleges in bangalore for puc
                                    </Typography>
                                    {/* ST Joseph pU College */}
                                    <Box>
                                        <Typography variant='h3' f sx={{ fontWeight: 600, mt: 3, fontSize: { md: '28px', xs: '25px', textDecoration: 'underline' } }}>
                                            1. St. Joseph’s Pre-University College
                                        </Typography>
                                        <Typography variant='body1' sx={{ mt: 3, fontSize: { md: '18px', xs: '16px', sm: '16px' } }}>
                                            One of Bangalore's most prominent schools, St. Joseph's Pre-University College is renowned for both its long history and exceptional academic record. Established in 1972, the college has become synonymous with quality education & holistic development.
                                        </Typography>
                                        <Box sx={{ mt: 4, border: '1px solid #000', padding: '10px' }}>
                                            <img src={st} style={{ height: '100%', width: '100%' }} />
                                        </Box>
                                        <Box>
                                            <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                                Key Highlights
                                            </Typography>
                                            <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px', }, mt: 1 }}>
                                                        <strong>Streams Offered :</strong> Science, Commerce, & Arts
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Courses :</strong> The college offers a wide range of combinations, including Physics, Chemistry, Biology, Mathematics, Accountancy, Business Studies, Economics, History, and Political Science
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Reputation :</strong> Known for its highly qualified faculty and disciplined approach, St. Joseph’s consistently produces excellent academic results and ranks among the <strong><a href="https://www.getmycollege.com/colleges/top-pu-colleges-in-bangalore" target="_blank" rel="noopener noreferrer" style={{ color: 'blue', textDecoration: 'underline' }}>top 10 best colleges in bangalore for puc</a></strong>,
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Facilities :</strong> The college is equipped with modern infrastructure, including well-equipped labs, libraries, sports facilities, and a spacious campus for various co-curricular activities.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Extracurriculars :</strong> The institution emphasizes holistic development, offering numerous extracurricular activities such as sports, cultural events, & student clubs to foster creativity & leadership.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong> <LocationOnIcon /> Location:</strong> Located in S.G. Palya Bangalore, it is easily accessible, making it a popular choice for students.
                                                    </Typography>
                                                </li>
                                            </ul>
                                        </Box>
                                        <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                            Admission Process
                                        </Typography>
                                        <Box sx={{ mt: 4, border: '1px solid #000', padding: '10px' }}>
                                            <img src={stadmission} style={{ height: '100%', width: '100%' }} />
                                        </Box>
                                        <Typography variant='body1' sx={{ mt: 3, fontSize: { md: '18px', xs: '16px', sm: '16px' } }}>
                                            The college admits students based on merit, with cut-off marks determined each year based on performance in the Class 10 board exams.  For more information go Through Official website <strong><a href="https://www.getmycollege.com/college/bangalore/st-joseph-pu-college/admission" target="_blank" rel="noopener noreferrer" style={{ color: 'blue', textDecoration: 'underline' }}>Know More</a></strong>
                                        </Typography>
                                    </Box>
                                    <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                        Alumni
                                    </Typography>
                                    <Box sx={{ flexGrow: 1, p: 2 }}>

                                        <Grid container spacing={1} justifyContent="center">

                                            {data.map((item, index) => (
                                                <Grid item xs={12} sm={4} key={index}>
                                                    <Paper
                                                        elevation={0}
                                                        sx={{
                                                            display: "flex",
                                                            flexDirection: "column",
                                                            alignItems: "center",
                                                            justifyContent: "center",
                                                            textAlign: "center",
                                                            py: 3,
                                                            border: "2px solid #ddd", // Light grey border
                                                            // borderRadius: "10px", // Rounded corners
                                                            // boxShadow: "0 4px 10px rgba(0,0,0,0.1)", // Subtle shadow
                                                        }}
                                                    >
                                                        <Box sx={{ mb: 1, color: 'darkcyan' }}>{item.icon}</Box>
                                                        <Typography variant="body1" sx={{ fontWeight: 400 }}>
                                                            {item.value}
                                                        </Typography>
                                                        <Typography variant="subtitle1" sx={{ fontWeight: 600, mt: 1 }}>
                                                            {item.label}
                                                        </Typography>
                                                    </Paper>
                                                </Grid>
                                            ))}
                                        </Grid>
                                    </Box>
                                    {/* Mount Carmel pU College */}
                                    <Box>
                                        <Typography variant='h3' f sx={{ fontWeight: 600, mt: 3, fontSize: { md: '28px', xs: '25px' }, textDecoration: 'underline' }}>
                                            2. Mount Carmel PU College
                                        </Typography>
                                        <Typography variant='body1' sx={{ mt: 3, fontSize: { md: '18px', xs: '16px', sm: '16px' } }}>
                                            Mount Carmel PU College, established in 1948, is one of the top institutions in Bangalore, known for its exceptional educational standards & focus on all-around development. Catering primarily to female students the college has become a landmark in providing quality pre-university education
                                        </Typography>
                                        <Box sx={{ mt: 4, border: '1px solid #000', padding: '10px' }}>
                                            <img src={mountb} style={{ height: '100%', width: '100%' }} />
                                        </Box>
                                        <Box>
                                            <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                                Key Highlights
                                            </Typography>
                                            <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px', }, mt: 1 }}>
                                                        <strong>Streams Offered :</strong> Science, Commerce, & Arts
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Courses :</strong> The college offers a variety of combinations, including PCMB (Physics, Chemistry, Mathematics, Biology), PCMC (Physics, Chemistry, Mathematics, Computer Science), Commerce (CEBA, MEBA), and Arts (HEPS, HESP)
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Reputation :</strong> Mount Carmel PU College is renowned for its disciplined approach and consistent academic excellence. It has been consistently ranked among the <strong><a href="https://www.getmycollege.com/colleges/top-pu-colleges-in-bangalore" target="_blank" rel="noopener noreferrer" style={{ color: 'blue', textDecoration: 'underline' }}>top 10 PU colleges </a></strong>  producing high achievers in both board exams and entrance exams.,
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Facilities :</strong> The college boasts a modern campus with state-of-the-art classrooms, well-equipped labs, a vast library, sports facilities, & auditoriums for cultural & academic events.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Extracurriculars :</strong> Mount Carmel encourages participation in various extracurricular activities, including sports, performing arts, and social outreach programs, to promote leadership, creativity, and social responsibility.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong> <LocationOnIcon /> Location:</strong> The college Located in Palace Road. It offers easy access and is well-connected to other parts of the city.
                                                    </Typography>
                                                </li>
                                            </ul>
                                        </Box>
                                        <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                            Admission Process
                                        </Typography>
                                        <Box sx={{ mt: 4, border: '1px solid #000', padding: '10px' }}>
                                            <img src={mountadm} style={{ height: '100%', width: '100%' }} />
                                        </Box>
                                        <Typography variant='body1' sx={{ mt: 3, fontSize: { md: '18px', xs: '16px', sm: '16px' } }}>
                                            Mount Carmel PU College admits students based on their Class 10 marks, with specific cut-offs each year. The college offers both online and offline applications, making the admission process simple & accessible.  For more information go Through  website <strong><a href="https://www.getmycollege.com/college/bangalore/mount-carmel-pu-college%20/admission" target="_blank" rel="noopener noreferrer" style={{ color: 'blue', textDecoration: 'underline' }}>Know More</a></strong>
                                        </Typography>
                                    </Box>
                                    <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                        Alumni
                                    </Typography>
                                    <Box sx={{ flexGrow: 1, p: 2 }}>

                                        <Grid container spacing={1} justifyContent="center">

                                            {mount.map((item, index) => (
                                                <Grid item xs={12} sm={4} key={index}>
                                                    <Paper
                                                        elevation={0}
                                                        sx={{
                                                            display: "flex",
                                                            flexDirection: "column",
                                                            alignItems: "center",
                                                            justifyContent: "center",
                                                            textAlign: "center",
                                                            py: 3,
                                                            border: "2px solid #ddd", // Light grey border
                                                            // borderRadius: "10px", // Rounded corners
                                                            // boxShadow: "0 4px 10px rgba(0,0,0,0.1)", // Subtle shadow
                                                        }}
                                                    >
                                                        <Box sx={{ mb: 1, color: 'darkcyan' }}>{item.icon}</Box>
                                                        <Typography variant="body1" sx={{ fontWeight: 400 }}>
                                                            {item.value}
                                                        </Typography>
                                                        <Typography variant="subtitle1" sx={{ fontWeight: 600, mt: 1 }}>
                                                            {item.label}
                                                        </Typography>
                                                    </Paper>
                                                </Grid>
                                            ))}
                                        </Grid>
                                    </Box>
                                    {/* Christ */}
                                    <Box>
                                        <Typography variant='h3' f sx={{ fontWeight: 600, mt: 3, fontSize: { md: '28px', xs: '25px' }, textDecoration: 'underline' }}>
                                            3. Christ PU College
                                        </Typography>
                                        <Typography variant='body1' sx={{ mt: 3, fontSize: { md: '18px', xs: '16px', sm: '16px' } }}>
                                            Christ PU College is a highly reputed institution in Bangalore, known for its academic excellence, disciplined environment, and holistic education approach. The college is part of the prestigious Christ group which has a strong legacy in higher education.
                                        </Typography>
                                        <Box sx={{ mt: 4, border: '1px solid #000', padding: '10px' }}>
                                            <img src={christ1} style={{ height: '100%', width: '100%' }} />
                                        </Box>
                                        <Box>
                                            <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                                Key Highlights
                                            </Typography>
                                            <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px', }, mt: 1 }}>
                                                        <strong>Streams Offered :</strong> Science, Commerce, & Arts
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Courses :</strong> Offers a variety of subject combinations, including PCMB, PCMC, CEBA, HEPS, and MEBA, catering to diverse career aspirations.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Reputation :</strong> Ranked among the <strong><a href="https://www.getmycollege.com/colleges/top-pu-colleges-in-bangalore" target="_blank" rel="noopener noreferrer" style={{ color: 'blue', textDecoration: 'underline' }}>top 10 colleges in bangalore</a></strong>, Christ PU College is known for its rigorous academic structure and high success rates in board exams.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Facilities :</strong> Equipped with modern classrooms, advanced science and computer labs, a well-stocked library, and excellent sports infrastructure.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Extracurriculars :</strong> Encourages students to participate in cultural events, leadership programs, and sports to ensure all-round development.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong> <LocationOnIcon /> Location:</strong> Strategically located in Bangalore, providing easy accessibility to students from different parts of the city.
                                                    </Typography>
                                                </li>
                                            </ul>
                                        </Box>
                                        <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                            Admission Process
                                        </Typography>
                                        <Box sx={{ mt: 4, border: '1px solid #000', padding: '10px' }}>
                                            <img src={christadm} style={{ height: '100%', width: '100%' }} />
                                        </Box>
                                        <Typography variant='body1' sx={{ mt: 3, fontSize: { md: '18px', xs: '16px', sm: '16px' } }}>
                                            Admissions are based on merit, with preference given to students who have strong academic records in their Class 10 board exams. The application process is available online through the official website, and students can also visit the campus for counseling.  For more information go Through Official website <strong><a href="https://www.getmycollege.com/college/bangalore/christ-pu-college/admission" target="_blank" rel="noopener noreferrer" style={{ color: 'blue', textDecoration: 'underline' }}>Know More</a></strong>
                                        </Typography>
                                    </Box>
                                    <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                        Alumni
                                    </Typography>
                                    <Box sx={{ flexGrow: 1, p: 2 }}>

                                        <Grid container spacing={1} justifyContent="center">

                                            {christ.map((item, index) => (
                                                <Grid item xs={12} sm={4} key={index}>
                                                    <Paper
                                                        elevation={0}
                                                        sx={{
                                                            display: "flex",
                                                            flexDirection: "column",
                                                            alignItems: "center",
                                                            justifyContent: "center",
                                                            textAlign: "center",
                                                            py: 3,
                                                            border: "2px solid #ddd", // Light grey border
                                                            // borderRadius: "10px", // Rounded corners
                                                            // boxShadow: "0 4px 10px rgba(0,0,0,0.1)", // Subtle shadow
                                                        }}
                                                    >
                                                        <Box sx={{ mb: 1, color: 'darkcyan' }}>{item.icon}</Box>
                                                        <Typography variant="body1" sx={{ fontWeight: 400 }}>
                                                            {item.value}
                                                        </Typography>
                                                        <Typography variant="subtitle1" sx={{ fontWeight: 600, mt: 1 }}>
                                                            {item.label}
                                                        </Typography>
                                                    </Paper>
                                                </Grid>
                                            ))}
                                        </Grid>
                                    </Box>

                                    {/* ssmrv */}
                                    <Box>
                                        <Typography variant='h3' f sx={{ fontWeight: 600, mt: 3, fontSize: { md: '28px', xs: '25px' }, textDecoration: 'underline' }}>
                                            4. SSMRV PU College
                                        </Typography>
                                        <Typography variant='body1' sx={{ mt: 3, fontSize: { md: '18px', xs: '16px', sm: '16px' } }}>
                                            SSMRV Pre-University College, located in Bangalore, is a reputed institution known for its academic excellence & holistic development approach. Affiliated with the Karnataka State Pre-University Board, the college offers Science, Commerce, and Arts streams along with specialized coaching for competitive exams.
                                        </Typography>
                                        <Box sx={{ mt: 4, border: '1px solid #000', padding: '10px' }}>
                                            <img src={ssmrv1} style={{ height: '100%', width: '100%' }} />
                                        </Box>
                                        <Box>
                                            <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                                Key Highlights
                                            </Typography>
                                            <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px', }, mt: 1 }}>
                                                        <strong>Streams Offered :</strong> Science, Commerce, & Arts
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Courses :</strong> The college offers a wide range of combinations, including Physics, Chemistry, Biology, Mathematics, Accountancy, Business Studies, Economics, History, & Political Science.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Reputation :</strong> SSMRV PU College is known for its excellent academic environment, experienced faculty, and student-centric approach, consistently ranking among the top PU colleges in Bangalore.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Facilities :</strong> Equipped with modern infrastructure, the college provides well-maintained labs, a resourceful library, spacious classrooms, and sports facilities to enhance student learning.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Extracurriculars :</strong> The institution encourages holistic development through various extracurricular activities such as cultural events, sports, student clubs & leadership programs.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong> <LocationOnIcon /> Location:</strong>Situated JAYANAGAR in Bangalore, the college offers easy accessibility & a well-connected campus, making it a preferred choice for students.
                                                    </Typography>
                                                </li>
                                            </ul>
                                        </Box>
                                        <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                            Admission Process
                                        </Typography>
                                        <Box sx={{ mt: 4, border: '1px solid #000', padding: '10px' }}>
                                            <img src={ssmrvadm} style={{ height: '100%', width: '100%' }} />
                                        </Box>
                                        <Typography variant='body1' sx={{ mt: 3, fontSize: { md: '18px', xs: '16px', sm: '16px' } }}>
                                            Admissions are merit-based, with cut-off marks determined annually based on Class 10 board exam performance.  For more information go Through Official website <strong><a href="https://www.getmycollege.com/college/bangalore/ssmrv-pu-college/admission" target="_blank" rel="noopener noreferrer" style={{ color: 'blue', textDecoration: 'underline' }}>Know More</a></strong>
                                        </Typography>
                                    </Box>
                                    <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                        Alumni
                                    </Typography>
                                    <Box sx={{ flexGrow: 1, p: 2 }}>

                                        <Grid container spacing={1} justifyContent="center">

                                            {ssmrv.map((item, index) => (
                                                <Grid item xs={12} sm={4} key={index}>
                                                    <Paper
                                                        elevation={0}
                                                        sx={{
                                                            display: "flex",
                                                            flexDirection: "column",
                                                            alignItems: "center",
                                                            justifyContent: "center",
                                                            textAlign: "center",
                                                            py: 3,
                                                            border: "2px solid #ddd", // Light grey border
                                                            // borderRadius: "10px", // Rounded corners
                                                            // boxShadow: "0 4px 10px rgba(0,0,0,0.1)", // Subtle shadow
                                                        }}
                                                    >
                                                        <Box sx={{ mb: 1, color: 'darkcyan' }}>{item.icon}</Box>
                                                        <Typography variant="body1" sx={{ fontWeight: 400 }}>
                                                            {item.value}
                                                        </Typography>
                                                        <Typography variant="subtitle1" sx={{ fontWeight: 600, mt: 1 }}>
                                                            {item.label}
                                                        </Typography>
                                                    </Paper>
                                                </Grid>
                                            ))}
                                        </Grid>
                                    </Box>

                                    {/* nmkrv */}

                                    <Box>
                                        <Typography variant='h3' f sx={{ fontWeight: 600, mt: 3, fontSize: { md: '28px', xs: '25px' }, textDecoration: 'underline' }}>
                                            5. NMKRV PU College
                                        </Typography>
                                        <Typography variant='body1' sx={{ mt: 3, fontSize: { md: '18px', xs: '16px', sm: '16px' } }}>
                                            NMKRV PU College is a well-established and reputed institution in Bangalore, dedicated to providing quality education for women. Known for its academic excellence and vibrant campus life, the college offers a strong foundation for students aiming for higher studies and career success.
                                        </Typography>
                                        <Box sx={{ mt: 4, border: '1px solid #000', padding: '10px' }}>
                                            <img src={nmkrv1} style={{ height: '100%', width: '100%' }} />
                                        </Box>
                                        <Box>
                                            <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                                Key Highlights
                                            </Typography>
                                            <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px', }, mt: 1 }}>
                                                        <strong>Streams Offered :</strong> Science, Commerce, & Arts
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Courses :</strong> The college provides various subject combinations, including PCMB (Physics, Chemistry, Mathematics, Biology), PCMC (Physics, Chemistry, Mathematics, Computer Science), CEBA (Commerce, Economics, Business Studies, Accountancy), and HEPS (History, Economics, Political Science, Sociology).
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Reputation :</strong> Ranked among the <strong>Top 10 PU colleges in Bangalore</strong>, NMKRV is known for its disciplined academic structure and focus on student empowerment.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Facilities :</strong> The college features modern classrooms, well-equipped science and computer labs, a library, and sports facilities to encourage both academic and extracurricular development.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Extracurriculars :</strong> NMKRV promotes cultural, literary, & sports activities, providing students with a well-rounded educational experience.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong> <LocationOnIcon />Location:</strong> Situated in Jayanagar, Bangalore, the college is easily accessible and offers a safe environment for students.
                                                    </Typography>
                                                </li>
                                            </ul>
                                        </Box>
                                        <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                            Admission Process
                                        </Typography>
                                        <Box sx={{ mt: 4, border: '1px solid #000', padding: '10px' }}>
                                            <img src={nmkrvadm} style={{ height: '100%', width: '100%' }} />
                                        </Box>
                                        <Typography variant='body1' sx={{ mt: 3, fontSize: { md: '18px', xs: '16px', sm: '16px' } }}>
                                            Admission is based on merit, with eligibility determined by Class 10 board exam results.

                                            NMKRV PU College is an excellent choice for young women seeking a balanced & progressive educational experience in Bangalore.  For more information go Through our Official website <strong><a href="https://www.getmycollege.com/college/bangalore/nmkrv-pu-college/admission" target="_blank" rel="noopener noreferrer" style={{ color: 'blue', textDecoration: 'underline' }}>Know More</a></strong>
                                        </Typography>
                                    </Box>
                                    <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                        Alumni
                                    </Typography>
                                    <Box sx={{ flexGrow: 1, p: 2 }}>

                                        <Grid container spacing={1} justifyContent="center">

                                            {nmkrv.map((item, index) => (
                                                <Grid item xs={12} sm={4} key={index}>
                                                    <Paper
                                                        elevation={0}
                                                        sx={{
                                                            display: "flex",
                                                            flexDirection: "column",
                                                            alignItems: "center",
                                                            justifyContent: "center",
                                                            textAlign: "center",
                                                            py: 3,
                                                            border: "2px solid #ddd", // Light grey border
                                                            // borderRadius: "10px", // Rounded corners
                                                            // boxShadow: "0 4px 10px rgba(0,0,0,0.1)", // Subtle shadow
                                                        }}
                                                    >
                                                        <Box sx={{ mb: 1, color: 'darkcyan' }}>{item.icon}</Box>
                                                        <Typography variant="body1" sx={{ fontWeight: 400 }}>
                                                            {item.value}
                                                        </Typography>
                                                        <Typography variant="subtitle1" sx={{ fontWeight: 600, mt: 1 }}>
                                                            {item.label}
                                                        </Typography>
                                                    </Paper>
                                                </Grid>
                                            ))}
                                        </Grid>
                                    </Box>


                                    {/* National PU Colleges */}

                                    <Box>
                                        <Typography variant='h3' f sx={{ fontWeight: 600, mt: 3, fontSize: { md: '28px', xs: '25px' }, textDecoration: 'underline' }}>
                                            6. National PU College, Basavanagudi
                                        </Typography>
                                        <Typography variant='body1' sx={{ mt: 3, fontSize: { md: '18px', xs: '16px', sm: '16px' } }}>
                                            National PU College, Basavanagudi, is one of Bangalore’s oldest and most reputed pre-university institutions, known for its strong academic foundation and disciplined learning environment. Established over a century ago, the college has consistently produced top-performing students.
                                        </Typography>
                                        <Box sx={{ mt: 4, border: '1px solid #000', padding: '10px' }}>
                                            <img src={national} style={{ height: '100%', width: '100%' }} />
                                        </Box>
                                        <Box>
                                            <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                                Key Highlights
                                            </Typography>
                                            <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px', }, mt: 1 }}>
                                                        <strong>Streams Offered :</strong> Science and Commerce
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Courses :</strong> The college offers combinations like PCMB (Physics, Chemistry, Mathematics, Biology), PCMC (Physics, Chemistry, Mathematics, Computer Science), and CEBA (Computer Science, Economics, Business Studies, Accountancy).
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Reputation :</strong> Recognized for its academic excellence and student-centered approach, it ranks among the top colleges in Bangalore.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Facilities :</strong> Well-equipped classrooms, laboratories, a digital library, and a focus on modern learning methodologies.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Extracurriculars :</strong> Encourages students to participate in sports, cultural events, and various student-led clubs to enhance overall personality development.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong> <LocationOnIcon /> Location:</strong> Situated in Basavanagudi, one of Bangalore’s prime educational hubs, making it convenient for students from various parts of the city.
                                                    </Typography>
                                                </li>
                                            </ul>
                                        </Box>
                                        <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                            Admission Process
                                        </Typography>
                                        <Box sx={{ mt: 4, border: '1px solid #000', padding: '10px' }}>
                                            <img src={nationaladm} style={{ height: '100%', width: '100%' }} />
                                        </Box>
                                        <Typography variant='body1' sx={{ mt: 3, fontSize: { md: '18px', xs: '16px', sm: '16px' } }}>
                                            Admission is based on merit, with Class 10 board exam scores determining eligibility.National PU College is an excellent choice for students looking for a strong academic foundation & disciplined learning environment. For more information go Through Official website <strong><a href="https://www.getmycollege.com/college/bangalore/national-pu-college/admission" target="_blank" rel="noopener noreferrer" style={{ color: 'blue', textDecoration: 'underline' }}>Know More</a></strong>
                                        </Typography>
                                    </Box>
                                    <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                        Alumni
                                    </Typography>
                                    <Box sx={{ flexGrow: 1, p: 2 }}>

                                        <Grid container spacing={1} justifyContent="center">

                                            {mount.map((item, index) => (
                                                <Grid item xs={12} sm={4} key={index}>
                                                    <Paper
                                                        elevation={0}
                                                        sx={{
                                                            display: "flex",
                                                            flexDirection: "column",
                                                            alignItems: "center",
                                                            justifyContent: "center",
                                                            textAlign: "center",
                                                            py: 3,
                                                            border: "2px solid #ddd", // Light grey border
                                                            // borderRadius: "10px", // Rounded corners
                                                            // boxShadow: "0 4px 10px rgba(0,0,0,0.1)", // Subtle shadow
                                                        }}
                                                    >
                                                        <Box sx={{ mb: 1, color: 'darkcyan' }}>{item.icon}</Box>
                                                        <Typography variant="body1" sx={{ fontWeight: 400 }}>
                                                            {item.value}
                                                        </Typography>
                                                        <Typography variant="subtitle1" sx={{ fontWeight: 600, mt: 1 }}>
                                                            {item.label}
                                                        </Typography>
                                                    </Paper>
                                                </Grid>
                                            ))}
                                        </Grid>
                                    </Box>
                                    {/* Narayana PU Colleges */}
                                    <Box>
                                        <Typography variant='h3' f sx={{ fontWeight: 600, mt: 3, fontSize: { md: '28px', xs: '25px' }, textDecoration: 'underline' }}>
                                            7. Narayana PU Colleges
                                        </Typography>
                                        <Typography variant='body1' sx={{ mt: 3, fontSize: { md: '18px', xs: '16px', sm: '16px' } }}>
                                            Narayana PU College is a well-known institution in Bangalore, recognized for its academic excellence & specialized coaching for competitive exams. With a strong focus on science & commerce education, the college has gained a reputation for producing top-ranking students in board and entrance exams.
                                        </Typography>
                                        <Box sx={{ mt: 4, border: '1px solid #000', padding: '10px' }}>
                                            <img src={narayana} style={{ height: '100%', width: '100%' }} />
                                        </Box>
                                        <Box>
                                            <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                                Key Highlights
                                            </Typography>
                                            <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px', }, mt: 1 }}>
                                                        <strong>Streams Offered :</strong> Science and Commerce
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Courses :</strong> Popular combinations include PCMB, PCMC, PCME, CEBA, and MEBA.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Reputation :</strong> Known for its rigorous academic curriculum and integrated coaching for JEE, NEET, and CA exams, making it one of the top PU colleges in Bangalore.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Facilities :</strong> The college provides <b>modern classrooms, advanced labs, digital learning resources, & well-equipped libraries</b> to support student learning.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Extracurriculars :</strong>  While the primary focus is academics, the college encourages career-oriented activities, Olympiads, and skill-based programs.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong> <LocationOnIcon /> Location:</strong> Narayana PU Colleges have multiple branches across Bangalore making them easily accessible for students.
                                                    </Typography>
                                                </li>
                                            </ul>
                                        </Box>
                                        <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                            Admission Process
                                        </Typography>
                                        <Box sx={{ mt: 4, border: '1px solid #000', padding: '10px' }}>
                                            <img src={narayanaadm} style={{ height: '100%', width: '100%' }} />
                                        </Box>
                                        <Typography variant='body1' sx={{ mt: 3, fontSize: { md: '18px', xs: '16px', sm: '16px' } }}>
                                            Admission is merit-based, with cut-offs varying based on Class 10 board exam results. Early applicants often get priority, and scholarships are available for high-performing students.

                                            Narayana PU College is an ideal choice for students aiming for top ranks in board exams & competitive entrance tests, offering a structured and disciplined academic environment.  For more information go Through Official website <strong><a href="https://www.getmycollege.com/college/bangalore/narayana-pu-college/admission" target="_blank" rel="noopener noreferrer" style={{ color: 'blue', textDecoration: 'underline' }}>Know More</a></strong>
                                        </Typography>
                                    </Box>
                                    <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                        Alumni
                                    </Typography>
                                    <Box sx={{ flexGrow: 1, p: 2 }}>

                                        <Grid container spacing={1} justifyContent="center">

                                            {mount.map((item, index) => (
                                                <Grid item xs={12} sm={4} key={index}>
                                                    <Paper
                                                        elevation={0}
                                                        sx={{
                                                            display: "flex",
                                                            flexDirection: "column",
                                                            alignItems: "center",
                                                            justifyContent: "center",
                                                            textAlign: "center",
                                                            py: 3,
                                                            border: "2px solid #ddd", // Light grey border
                                                            // borderRadius: "10px", // Rounded corners
                                                            // boxShadow: "0 4px 10px rgba(0,0,0,0.1)", // Subtle shadow
                                                        }}
                                                    >
                                                        <Box sx={{ mb: 1, color: 'darkcyan' }}>{item.icon}</Box>
                                                        <Typography variant="body1" sx={{ fontWeight: 400 }}>
                                                            {item.value}
                                                        </Typography>
                                                        <Typography variant="subtitle1" sx={{ fontWeight: 600, mt: 1 }}>
                                                            {item.label}
                                                        </Typography>
                                                    </Paper>
                                                </Grid>
                                            ))}
                                        </Grid>
                                    </Box>
                                    {/* Jnana Jyothi  */}
                                    <Box>
                                        <Typography variant='h3' f sx={{ fontWeight: 600, mt: 3, fontSize: { md: '28px', xs: '25px' }, textDecoration: 'underline' }}>
                                            8. Jnana Jyothi PU College
                                        </Typography>
                                        <Typography variant='body1' sx={{ mt: 3, fontSize: { md: '18px', xs: '16px', sm: '16px' } }}>
                                            Jnana Jyothi PU College is a reputed institution in Bangalore, known for its commitment to academic excellence & student-centric learning. The college focuses on providing high-quality education with a strong emphasis on discipline & holistic development.
                                        </Typography>
                                        <Box sx={{ mt: 4, border: '1px solid #000', padding: '10px' }}>
                                            <img src={jnana} style={{ height: '100%', width: '100%' }} />
                                        </Box>
                                        <Box>
                                            <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                                Key Highlights
                                            </Typography>
                                            <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px', }, mt: 1 }}>
                                                        <strong>Streams Offered :</strong> Science, Commerce, & Arts
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Courses :</strong> Offers subject combinations like PCMB, PCMC, CEBA, SEBA, and HEPS to cater to diverse career aspirations.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Reputation :</strong> Recognized for its consistent academic results and student success in board exams and competitive tests.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Facilities :</strong> Well-equipped classrooms, advanced science and computer labs, a resourceful library, and sports facilities for overall growth.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Extracurriculars :</strong> Encourages student participation in sports, cultural activities, leadership programs, and skill-building workshops.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong> <LocationOnIcon /> Location:</strong> Strategically located in Bangalore, making it accessible for students from different parts of the city.
                                                    </Typography>
                                                </li>
                                            </ul>
                                        </Box>
                                        <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                            Admission Process
                                        </Typography>
                                        <Box sx={{ mt: 4, border: '1px solid #000', padding: '10px' }}>
                                            <img src={jnanaadm} style={{ height: '100%', width: '100%' }} />
                                        </Box>
                                        <Typography variant='body1' sx={{ mt: 3, fontSize: { md: '18px', xs: '16px', sm: '16px' } }}>
                                            Admission is based on merit, with eligibility criteria depending on Class 10 board exam scores. The application process includes online & offline submission options.

                                            Jnana Jyothi PU College continues to be a preferred choice for students aiming for a strong academic foundation and overall personality development.  For more information go Through Official website <strong><a href="https://www.getmycollege.com/college/bangalore/jnana-jyothi-pu-college/admission" target="_blank" rel="noopener noreferrer" style={{ color: 'blue', textDecoration: 'underline' }}>Know More</a></strong>
                                        </Typography>
                                    </Box>
                                    <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                        Alumni
                                    </Typography>
                                    <Box sx={{ flexGrow: 1, p: 2 }}>

                                        <Grid container spacing={1} justifyContent="center">

                                            {mount.map((item, index) => (
                                                <Grid item xs={12} sm={4} key={index}>
                                                    <Paper
                                                        elevation={0}
                                                        sx={{
                                                            display: "flex",
                                                            flexDirection: "column",
                                                            alignItems: "center",
                                                            justifyContent: "center",
                                                            textAlign: "center",
                                                            py: 3,
                                                            border: "2px solid #ddd", // Light grey border
                                                            // borderRadius: "10px", // Rounded corners
                                                            // boxShadow: "0 4px 10px rgba(0,0,0,0.1)", // Subtle shadow
                                                        }}
                                                    >
                                                        <Box sx={{ mb: 1, color: 'darkcyan' }}>{item.icon}</Box>
                                                        <Typography variant="body1" sx={{ fontWeight: 400 }}>
                                                            {item.value}
                                                        </Typography>
                                                        <Typography variant="subtitle1" sx={{ fontWeight: 600, mt: 1 }}>
                                                            {item.label}
                                                        </Typography>
                                                    </Paper>
                                                </Grid>
                                            ))}
                                        </Grid>
                                    </Box>
                                    {/* PES */}
                                    <Box>
                                        <Typography variant='h3' f sx={{ fontWeight: 600, mt: 3, fontSize: { md: '28px', xs: '25px' }, textDecoration: 'underline' }}>
                                            9. PES Pre-University College
                                        </Typography>
                                        <Typography variant='body1' sx={{ mt: 3, fontSize: { md: '18px', xs: '16px', sm: '16px' } }}>
                                            PES Pre-University College is a highly reputed institution in Bangalore, known for its strong academic focus and excellent coaching for competitive exams. As part of the PES Group of Institutions, the college emphasizes a blend of classroom learning & practical application to prepare students for future challenges.
                                        </Typography>
                                        <Box sx={{ mt: 4, border: '1px solid #000', padding: '10px' }}>
                                            <img src={pes} style={{ height: '100%', width: '100%' }} />
                                        </Box>
                                        <Box>
                                            <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                                Key Highlights
                                            </Typography>
                                            <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px', }, mt: 1 }}>
                                                        <strong>Streams Offered :</strong> Science and Commerce
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Courses :</strong> The college provides subject combinations like PCMB (Physics, Chemistry, Mathematics, Biology), PCMC (Physics, Chemistry, Mathematics, Computer Science), and Commerce with Business Studies and Accountancy.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Reputation :</strong> Recognized for its rigorous academic structure, PES PU College ranks among the top PU colleges in Bangalore for Science and Commerce students.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Facilities :</strong> Equipped with modern laboratories, digital classrooms, an extensive library, and advanced sports facilities to support students' overall development.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Extracurriculars :</strong> Encourages students to participate in tech fests, sports tournaments, cultural activities, and leadership programs.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong> <LocationOnIcon /> Location:</strong> Strategically located in Bengaluru North University,PU

                                                        2GR3+FPW, Post, opp. Hanuman Temple Tippenahalli Nagasandra , Bangalore, India, providing easy access to students from different parts of the city.
                                                    </Typography>
                                                </li>
                                            </ul>
                                        </Box>
                                        <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                            Admission Process
                                        </Typography>
                                        <Box sx={{ mt: 4, border: '1px solid #000', padding: '10px' }}>
                                            <img src={pesadm} style={{ height: '100%', width: '100%' }} />
                                        </Box>
                                        <Typography variant='body1' sx={{ mt: 3, fontSize: { md: '18px', xs: '16px', sm: '16px' } }}>
                                            Admissions are based on Class 10 board exam performance, with a merit-based selection process. The college also offers integrated coaching for JEE, NEET & CET aspirants, making it a preferred choice for students aiming for top professional courses. For more information go Through Official website <strong><a href="https://www.getmycollege.com/college/bangalore/pse-pu-college-tippenhalli/admission" target="_blank" rel="noopener noreferrer" style={{ color: 'blue', textDecoration: 'underline' }}>Know More</a></strong>
                                        </Typography>
                                    </Box>
                                    <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                        Alumni
                                    </Typography>
                                    <Box sx={{ flexGrow: 1, p: 2 }}>

                                        <Grid container spacing={1} justifyContent="center">

                                            {mount.map((item, index) => (
                                                <Grid item xs={12} sm={4} key={index}>
                                                    <Paper
                                                        elevation={0}
                                                        sx={{
                                                            display: "flex",
                                                            flexDirection: "column",
                                                            alignItems: "center",
                                                            justifyContent: "center",
                                                            textAlign: "center",
                                                            py: 3,
                                                            border: "2px solid #ddd", // Light grey border
                                                            // borderRadius: "10px", // Rounded corners
                                                            // boxShadow: "0 4px 10px rgba(0,0,0,0.1)", // Subtle shadow
                                                        }}
                                                    >
                                                        <Box sx={{ mb: 1, color: 'darkcyan' }}>{item.icon}</Box>
                                                        <Typography variant="body1" sx={{ fontWeight: 400 }}>
                                                            {item.value}
                                                        </Typography>
                                                        <Typography variant="subtitle1" sx={{ fontWeight: 600, mt: 1 }}>
                                                            {item.label}
                                                        </Typography>
                                                    </Paper>
                                                </Grid>
                                            ))}
                                        </Grid>
                                    </Box>

                                    {/* BGS */}
                                    <Box>
                                        <Typography variant='h3' f sx={{ fontWeight: 600, mt: 3, fontSize: { md: '28px', xs: '25px' }, textDecoration: 'underline' }}>
                                            10. BGS PU College
                                        </Typography>
                                        <Typography variant='body1' sx={{ mt: 3, fontSize: { md: '18px', xs: '16px', sm: '16px' } }}>
                                            BGS Pre-University College is a reputed institution in Bangalore, known for its high academic standards, disciplined learning environment, and strong focus on student development. The college is part of the BGS Group of Institutions which is renowned for its excellence in education.
                                        </Typography>
                                        <Box sx={{ mt: 4, border: '1px solid #000', padding: '10px' }}>
                                            <img src={bgs} style={{ height: '100%', width: '100%' }} />
                                        </Box>
                                        <Box>
                                            <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                                Key Highlights
                                            </Typography>
                                            <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px', }, mt: 1 }}>
                                                        <strong>Streams Offered :</strong> Science, Commerce, & Arts
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Courses :</strong> The college provides various subject combinations, including PCMB (Physics, Chemistry, Mathematics, Biology), PCMC (Physics, Chemistry, Mathematics, Computer Science), and Commerce & Humanities options.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Reputation :</strong> Recognized among the <strong>top PU colleges in Bangalore,</strong> BGS PU College is known for its dedicated faculty and excellent academic results.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Facilities :</strong> The campus features well-equipped laboratories, a digital library, sports facilities, and modern classrooms to enhance the learning experience.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong>Extracurriculars :</strong> The college encourages participation in cultural events, sports, and leadership programs to ensure overall student development.
                                                    </Typography>
                                                </li>
                                                <li>
                                                    <Typography variant='body1' sx={{ fontSize: { md: '18px', xs: '16px', sm: '16px' }, mt: 1 }}>
                                                        <strong> <LocationOnIcon /> Location:</strong>  Situated in a well-connected area of Bangalore, Mahalakshmipuram, making it a convenient choice for students.
                                                    </Typography>
                                                </li>
                                            </ul>
                                        </Box>
                                        <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                            Admission Process
                                        </Typography>
                                        <Box sx={{ mt: 4, border: '1px solid #000', padding: '10px' }}>
                                            <img src={bgsadm} style={{ height: '100%', width: '100%' }} />
                                        </Box>
                                        <Typography variant='body1' sx={{ mt: 3, fontSize: { md: '18px', xs: '16px', sm: '16px' } }}>
                                            Admissions are based on merit, with students required to meet the eligibility criteria set by the institution. Applications can be submitted online through the official college website or directly at the campus.

                                            With its commitment to academic excellence and all-round student growth, BGS Pre-University College stands out as one of the top 10 best colleges in Bangalore for PUC.  For more information go Through Official website <strong><a href="https://www.getmycollege.com/college/bangalore/bgs-pu-college/admission" target="_blank" rel="noopener noreferrer" style={{ color: 'blue', textDecoration: 'underline' }}>Know More</a></strong>
                                        </Typography>
                                    </Box>
                                    <Typography variant='h4' sx={{ fontWeight: 600, mt: 3, fontSize: { md: '25px', xs: '25px' } }}>
                                        Alumni
                                    </Typography>
                                    <Box sx={{ flexGrow: 1, p: 2 }}>

                                        <Grid container spacing={1} justifyContent="center">

                                            {mount.map((item, index) => (
                                                <Grid item xs={12} sm={4} key={index}>
                                                    <Paper
                                                        elevation={0}
                                                        sx={{
                                                            display: "flex",
                                                            flexDirection: "column",
                                                            alignItems: "center",
                                                            justifyContent: "center",
                                                            textAlign: "center",
                                                            py: 3,
                                                            border: "2px solid #ddd", // Light grey border
                                                            // borderRadius: "10px", // Rounded corners
                                                            // boxShadow: "0 4px 10px rgba(0,0,0,0.1)", // Subtle shadow
                                                        }}
                                                    >
                                                        <Box sx={{ mb: 1, color: 'darkcyan' }}>{item.icon}</Box>
                                                        <Typography variant="body1" sx={{ fontWeight: 400 }}>
                                                            {item.value}
                                                        </Typography>
                                                        <Typography variant="subtitle1" sx={{ fontWeight: 600, mt: 1 }}>
                                                            {item.label}
                                                        </Typography>
                                                    </Paper>
                                                </Grid>
                                            ))}
                                        </Grid>
                                    </Box>

                                    <Box>
                                        <Typography variant='h3' f sx={{ fontWeight: 600, mt: 3, fontSize: { md: '28px', xs: '25px' }, textDecoration: 'underline' }}>
                                            Conclusion
                                        </Typography>
                                        <Typography variant='body1' sx={{ mt: 3, fontSize: { md: '18px', xs: '16px', sm: '16px' } }}>
                                            Choosing the right PU college can set the stage for your academic success & career. The <strong><a href="https://www.getmycollege.com/colleges/top-pu-colleges-in-bangalore" target="_blank" rel="noopener noreferrer" style={{ color: 'blue', textDecoration: 'underline' }}>Top 10 PU Colleges in Bangalore</a></strong>, listed here offer a blend of exceptional faculty, infrastructure, and career guidance to help students achieve their dreams. Whether you are inclined towards Science, Commerce or Arts. These colleges provide the best opportunities for your future.

                                            With the wide variety of courses and the excellent reputation these institutions uphold, students can confidently make an informed decision. Make sure to visit each college’s website for admission details, eligibility criteria, and deadlines.
                                        </Typography>

                                    </Box>

                                </CardContent>
                            </Card>
                        </Grid>

                    </Box>
                </Grid>

                {/* Form Section */}
                <Grid item xs={12} md={3} sx={{ mt: 10 }}>
                    <Box
                        sx={{
                            position: "sticky",
                            top: 70,
                            zIndex: 1,
                            borderRadius: "10px",
                            padding: 3,
                            width: "80%",
                            mt: 10,
                            border: "5px solid #1d1a57",
                        }}
                    >
                        <Box
                            sx={{
                                mt: -12,
                                width: 150,
                                height: 150,
                                borderRadius: "50%",
                                display: "flex",
                                backgroundColor: "#01234c",
                                justifyContent: "center",
                                alignItems: "center",
                                textAlign: "center",
                                mx: "auto",
                                mb: 2,
                            }}
                        >
                            <Typography
                                sx={{
                                    fontSize: 25,
                                    color: "#fff",
                                    fontWeight: "bold",
                                    textAlign: "center",
                                    fontFamily: "'Bentham', serif",
                                }}
                            >
                                Fill Your Details
                            </Typography>
                        </Box>

                        <Divider
                            sx={{
                                width: "70%",
                                height: 1,
                                backgroundColor: "#01234c",
                                mx: "auto",
                                mb: 1,
                            }}
                        />

                        <Typography
                            sx={{
                                textAlign: "center",
                                fontWeight: "bold",
                                fontFamily: "'Bentham', serif",
                            }}
                        >
                            Please Fill Out Your Details
                        </Typography>
                        <Typography
                            sx={{
                                textAlign: "center",
                                fontWeight: "bold",
                                fontFamily: "'Bentham', serif",
                            }}
                        >
                            Below to Allow Us to Assist You
                        </Typography>
                        <Typography
                            sx={{
                                textAlign: "center",
                                fontWeight: "bold",
                                fontFamily: "'Bentham', serif",
                            }}
                        >
                            Better
                        </Typography>
                        <Divider
                            sx={{
                                width: "70%",
                                height: 1,
                                backgroundColor: "#01234c",
                                mx: "auto",
                                mt: 1,
                            }}
                        />
                        <FormControl fullWidth margin="normal">
                            <TextField
                                placeholder="Enter Your Name"
                                size="small"
                                aria-label="Subject"
                            />
                        </FormControl>
                        <FormControl fullWidth margin="normal">
                            <TextField
                                placeholder="Enter Your Email"
                                size="small"
                                aria-label="Subject"
                            />
                        </FormControl>
                        <FormControl fullWidth margin="normal">
                            <TextField
                                placeholder="Enter Your Number"
                                size="small"
                                aria-label="Subject"
                            />
                        </FormControl>
                        <Box display="flex" justifyContent="center" mt={3}>
                            <Button
                                variant="contained"
                                sx={{
                                    width: "50%",
                                    height: "40px",
                                    backgroundColor: "#01234c",
                                    fontFamily: "'Josefin Sans', sans-serif",
                                    color: "#fff",
                                    ":hover": {
                                        backgroundColor: "#01234c",
                                    },
                                }}
                                endIcon={<SendIcon />}
                            >
                                Send Us
                            </Button>
                        </Box>
                    </Box>
                </Grid>

            </Grid >
        </>
    );
};

export default Courses;
