import { Grid, Typography, Card, CardMedia, CardContent } from '@mui/material';
import React, { useState } from 'react';
import blog1 from '../../images/top-10-pu-colleges-in-bangalore.png';
import blog2 from '../../images/about-us.png';
import blog3 from '../../images/bangalore-college.png';
import { useNavigate } from 'react-router-dom';

// Blog Data Array
const blogs = [
    { id: 1, title: 'Top 10 PU Colleges in Bangalore – Your Guide to Quality Education', image: blog1, path: '/blog-page/top-10-pu-colleges-in-bangalore' },
    { id: 2, title: 'Top Choices: Good PU Colleges in Bangalore for Science', image: blog2, path: '/blog-page/good-pu-colleges-in-bangalore-for-science' },
    { id: 3, title: 'How to Choose the Right PU College?', image: blog3, path: 'https://www.getmycollege.com/colleges/bangalore/article/residential-pu-colleges-in-dharwad' },
];


const Blogspage = () => {
    const [hoveredCard, setHoveredCard] = useState(null);
    const navigate = useNavigate();

    const handleViewMoreClick = (path) => {
        if (path.startsWith('http')) {
            // For external links
            window.location.href = path;
        } else {
            // For internal routing
            navigate(path);
        }
    };
    return (
        <Grid
            container
            spacing={3}
            sx={{
                height: { md: '80vh', xs: '230vh', sm: '100vh' },
                backgroundColor: '#fff',
                px: { xs: 2, sm: 4, md: 6 },
                py: { xs: 3, md: 5 },
                textAlign: 'center',
                justifyContent: 'center',
            }}
        >
            {/* Title & Description */}
            <Grid item xs={12}>
                <Typography
                    variant="h2"
                    sx={{
                        fontSize: { xs: '22px', sm: '28px', md: '40px' },
                        color: 'black',
                        fontWeight: 600,
                        mb: 2,
                        mt: { md: 10, sm: 16, xs: 10 }
                    }}
                >
                    Courses, Admissions & Career Guide
                </Typography>
                <Typography
                    variant="body1"
                    sx={{
                        fontSize: { xs: '16px', sm: '18px', md: '20px' },
                        lineHeight: 1.6,
                        color: '#333',
                    }}
                >
                    PU Colleges in Bangalore provides insights into top pre-university colleges, available streams, admission processes, & career opportunities. Whether you're looking for Science, Commerce, or Arts courses, we cover the best institutions, faculty, & facilities to help you make an informed choice.
                </Typography>
            </Grid>

            {/* Blog Cards Mapping */}
            {blogs.map((blog) => (
                <Grid item xs={12} sm={6} md={4} key={blog.id} >
                    <Card sx={{ height: '100%', cursor: 'pointer' }}>
                        <CardMedia
                            component="img"
                            image={blog.image}
                            alt={blog.title}
                            sx={{ height: 200, objectFit: 'cover' }} onClick={() => handleViewMoreClick(blog.path)}
                        />
                        <CardContent>
                            <Typography
                                variant="h6"
                                sx={{
                                    fontSize: { xs: '16px', sm: '18px' },
                                    fontWeight: 600,
                                    textAlign: 'center',
                                    color: '#333',
                                }} onClick={() => handleViewMoreClick(blog.path)}
                            >
                                {blog.title}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            ))}
        </Grid>
    );
};

export default Blogspage;
