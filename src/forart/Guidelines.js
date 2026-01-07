import { Grid, Button, Box, Typography, CardContent, Card } from '@mui/material'
import React from 'react'
import { useNavigate } from 'react-router-dom';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { styled } from '@mui/system';

const numberStyles = [
    '#B0D0E9', '#BEE8A6', '#F8E58C', '#F5B68C', '#F59A9A', '#D9A5D9',
    '#A5D9D2', '#C5C5C5', '#A5866C', '#6A8ACB', '#5DAE49', '#E0528B'
];

const NumberCircle = styled(Box)(({ theme, index }) => ({
    width: 60,
    height: 60,
    borderRadius: '50%',
    backgroundColor: numberStyles[index % numberStyles.length],
    color: 'black',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '22px',
    fontWeight: 'bold',
    fontFamily: 'cursive',
    position: 'relative',
    boxShadow: '2px 2px 10px rgba(0, 0, 0, 0.2)',
    '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        borderRadius: '50%',
        border: `10px solid ${numberStyles[index % numberStyles.length]}`,
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 50%, 50% 100%, 0% 50%)',
    }
}));

const colleges = [
    {
        name: "St. Joseph's PU College",
        description: "Known for its academic rigor and holistic development approach. St. Joseph's has a long history of excellence in the arts stream, providing students with a well-rounded education.",
        location: 'Bangalore, Museum Road',
        path: 'https://www.getmycollege.com/college/bangalore/st-joseph-pu-college',
        courses: 'History, Political Science, Sociology, Economics, Psychology, etc.'
    },
    {
        name: "Mount Carmel College",
        description: "A premier women’s college that combines tradition with modern teaching methods. Known for its diverse arts programs and strong extracurricular activities.",
        location: 'Bangalore, Palace Road',
        path: 'https://www.getmycollege.com/college/bangalore/mount-carmel-pu-college',
        courses: 'Political Science, Sociology, Economics, History, Psychology, etc.'
    },
    {
        name: "Christ Junior College",
        description: "Offers a comprehensive education in the arts, encouraging students to develop critical thinking and creativity. The college has a reputation for academic excellence and vibrant student life.",
        location: 'Bangalore, Hosur Road',
        path: 'https://www.getmycollege.com/college/bangalore/christ-pu-college',
        courses: 'Sociology, Psychology, Economics, Political Science, History, and more'
    },

    {
        name: "National College, Basavanagudi",
        description: "One of the oldest and most respected colleges in Bangalore. It offers a balanced mix of academics and extracurricular activities. ",
        location: 'Bangalore, Basavanagudi',
        path: 'https://www.getmycollege.com/college/bangalore/national-college-basavanagudi',
        courses: 'Sociology, Economics, History, Political Science, Psychology, and more'
    },
    {
        name: "Bangalore University (BU) - Pre-University",
        description: "A public university offering a range of arts courses. Known for its inclusive education approach and focus on academics ",
        location: 'Bangalore, Jnana Bharathi',
        path: 'https://www.getmycollege.com/college/bangalore/national-college-basavanagudi',
        courses: 'A variety of Arts subjects including Political Science, History, Sociology, Economics, etc.'
    },
    {
        name: "AMC (PU) Pre-University College",
        description: "Known for its modern infrastructure and academic excellence, this college provides a solid foundation in the arts stream. ",
        location: 'Bangalore, Bannergatta Road',
        path: 'https://www.getmycollege.com/college/bangalore/national-college-basavanagudi',
        courses: 'History, Economics, Political Science, Sociology.'
    },


];

const Guidelines = () => {
    const navigate = useNavigate();

    const handleViewMoreClick = (path) => {
        if (path.startsWith('http')) {
            window.location.href = path;
        } else {
            navigate(path);
        }
    };
    return (
        <Grid
            container
            spacing={3}
            sx={{
                backgroundColor: '#f5faf9',
                minHeight: '70vh',
                p: { xs: '20px 30px', md: '40px 60px' },

                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
            }}
        >
            {/* College List */}
            <Typography variant="h2" sx={{ fontSize: { xs: '22px', md: '30px' }, fontWeight: 600, fontFamily: 'serif', mt: 4, color: '#01234c', ml: { md: 0, xs: 3, sm: 2 }, }}>
                Here are some of the top institutions for Arts
            </Typography>
            <Grid container spacing={4} sx={{ px: { xs: 0, md: 2, sm: 0 }, py: { xs: 2, md: 6, sm: 3 }, ml: { md: 0, xs: -3, sm: -2 }, }}>

                {colleges.map((college, index) => (
                    <Grid item xs={12} md={4} key={index} >
                        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>

                            <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', }}>

                                <Typography
                                    variant="h2"
                                    sx={{
                                        fontSize: { xs: '18px', md: '20px' },
                                        fontWeight: 600,
                                        color: '#01234c',
                                        cursor: 'pointer',
                                        display: 'flex', // Align number and title horizontally
                                        alignItems: 'center', // Vertically align
                                        gap: '35px', // Increase spacing between number and title
                                        ml: 2
                                    }}
                                    onClick={() => handleViewMoreClick(college.path)}
                                >
                                    <NumberCircle index={index}>{index + 1}</NumberCircle>
                                    {college.name}
                                </Typography>


                                <Typography variant="body2" sx={{ fontSize: { xs: '14px', md: '16px' }, mt: 2 }}>
                                    <LocationOnIcon sx={{ fontSize: '15px' }} /> {college.location}
                                </Typography>
                                <Typography variant="body2" sx={{ fontSize: { xs: '14px', md: '16px' }, mt: 2 }}>
                                    {college.description}
                                </Typography>
                                <Typography variant="body2" sx={{ fontSize: { xs: '14px', md: '16px' }, mt: 2, mb: 2 }}>
                                    <b>Courses Offered : </b> {college.courses}
                                </Typography>
                                <Button
                                    variant="contained"
                                    sx={{
                                        mt: 2,
                                        backgroundColor: '#2b8cb5',
                                        color: '#fff',
                                        fontSize: { xs: '14px', md: '18px' },
                                        fontWeight: 600,
                                        borderRadius: '10px',
                                        textTransform: 'none',
                                        // width: '50%',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        display: 'flex', // Ensures flex layout for centering
                                        margin: '0 auto',  // Centers the button horizontally,
                                        width: 'fit-content',
                                        // mt: 2
                                    }}
                                    onClick={() => handleViewMoreClick(college.path)}
                                >
                                    Know More
                                </Button>

                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%', }}>
                <Button
                    variant="contained"
                    sx={{
                        backgroundColor: '#ff6f61',
                        borderRadius: '20px',
                        fontWeight: 600,
                        textTransform: 'none',
                        fontSize: { xs: '16px', md: '20px' },
                        px: { xs: 3, md: 2 },
                        py: { xs: 1, md: 2 },
                        height: '50px',
                        mt: -3,
                        mb: -2
                    }}
                    onClick={() => window.location.href = 'https://www.getmycollege.com/colleges/top-pu-colleges-in-bangalore'}
                >
                    Explore More
                </Button>
            </Box>
        </Grid>
    )
}

export default Guidelines
