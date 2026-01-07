import { Grid, Typography, Box, Button, CardContent, Card } from '@mui/material';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { jsPDF } from 'jspdf'; // Import jsPDF

const colleges = [
    {
        name: "St. Joseph's PU College",
        description: "Established in 1882, St. Joseph's PU College offers a rigorous science curriculum with state-of-the-art laboratories. The college is known for fostering both academic excellence and holistic development through a balanced focus on academics, extracurricular activities, and character building.",
        location: 'Bangalore, Shanatala Nagar',
        path: 'https://www.getmycollege.com/college/bangalore/st-joseph-pu-college'
    },
    {
        name: "Christ Junior College",
        description: "Christ Junior College is renowned for its high academic standards and comprehensive science programs. The college emphasizes overall student development by offering a rich mix of academic rigor, co-curricular activities, and leadership opportunities to foster well-rounded individuals.",
        location: 'Bangalore, S.G. Palya',
        path: 'https://www.getmycollege.com/college/bangalore/christ-pu-college'
    },
    {
        name: "Mount Carmel College",
        description: "A premier institution for women, Mount Carmel College offers a wide range of science streams. The college is known for its modern facilities, a strong focus on research and innovation, and empowering women through education and leadership opportunities.",
        location: 'Bangalore, Palace Road',
        path: 'https://www.getmycollege.com/college/bangalore/mount-carmel-pu-college'
    },
    {
        name: "NMKRV PU College",
        description: "NMKRV PU College is recognized for its dedicated faculty and comprehensive science curriculum. The college aims to provide an environment conducive to academic excellence while focusing on character-building, personality development, and hands-on learning experiences.",
        location: 'Bangalore, Jayanagar',
        path: 'https://www.getmycollege.com/college/bangalore/nmkrv-pu-college'
    },
    {
        name: "National College, Basavanagudi",
        description: "National College, Basavanagudi, is a well-established institution offering science streams with excellent infrastructure and faculty. The college provides a holistic education through its strong emphasis on academics, sports, and extracurricular activities.",
        location: 'Bangalore, Jayanagar',
        path: 'https://www.getmycollege.com/college/bangalore/national-college-basavanagudi'
    },
];

const Aboutgood = () => {
    const navigate = useNavigate();

    const handleViewMoreClick = (path) => {
        if (path.startsWith('http')) {
            window.location.href = path;
        } else {
            navigate(path);
        }
    };

    const handleDownload = () => {
        const doc = new jsPDF();

        doc.setFontSize(18);
        doc.text('Top PU Colleges in Bangalore', 14, 10);

        // Set table headers
        doc.setFontSize(12);
        doc.text('College Name', 14, 30);
        doc.text('Location', 90, 30);
        doc.text('Description', 130, 30);

        // Add college details to table rows
        colleges.forEach((college, index) => {
            const description = college.description;
            const splitDescription = doc.splitTextToSize(description, 180);
            doc.text(college.name, 14, 40 + (index * 20));
            doc.text(college.location, 90, 40 + (index * 20));
            doc.text(splitDescription, 160, 40 + (index * 20));
        });

        // Save PDF with the filename "colleges.pdf"
        doc.save('colleges.pdf');
    };

    return (
        <Grid
            container
            spacing={3}
            sx={{
                backgroundColor: '#ebeef0',
                minHeight: '100vh',  // Ensure full height for all screens
                p: { xs: '20px', sm: '30px', md: '40px 60px' },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                overflowX: 'hidden',
                mb: 4,
            }}
        >
            {/* Title Section */}
            <Grid item xs={12} textAlign="left">
                <Typography variant="h2" sx={{ fontSize: { xs: '22px', sm: '24px', md: '30px' }, fontWeight: 600, fontFamily: 'serif', color: '#453e34' }}>
                    Best PU Colleges in Bangalore for Academic Excellence
                </Typography>
                <Typography variant="body1" sx={{ fontSize: { xs: '14px', sm: '16px', md: '18px' }, fontFamily: 'serif', mt: 2, textAlign: 'justify' }}>
                    Bangalore is home to several top-tier PU (Pre-University) colleges that offer excellent academic programs and facilities. These colleges provide a wide range of courses including Science, Commerce & Arts to prepare students for competitive exams and higher education.
                </Typography>
                <Typography variant="h4" sx={{ fontSize: { xs: '18px', sm: '20px', md: '22px' }, fontWeight: 600, fontFamily: 'serif', mt: 4, color: '#f59207' }}>
                    Here are some of the top institutions for science
                </Typography>
            </Grid>

            {/* College List */}
            <Grid container spacing={4} sx={{ px: { xs: 2, sm: 4, md: 6 }, py: { xs: 2, sm: 3, md: 4 }, justifyContent: 'center', ml: -2, backgroundColor: '#fff', mt: 3 }}>
                {colleges.map((college, index) => (
                    <Grid item xs={12} key={index}>
                        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: '10px' }}>
                            <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                <Typography variant="h2" sx={{ fontSize: { xs: '16px', sm: '18px', md: '20px' }, fontWeight: 600, color: '#0076d7', cursor: 'pointer' }} onClick={() => handleViewMoreClick(college.path)}>
                                    {college.name}
                                </Typography>
                                <Typography variant="body2" sx={{ fontSize: { xs: '12px', sm: '14px', md: '16px' }, mt: 2 }}>
                                    <LocationOnIcon sx={{ fontSize: '15px' }} /> {college.location}
                                </Typography>
                                <Typography variant="body2" sx={{ fontSize: { xs: '12px', sm: '14px', md: '16px' }, mt: 2 }}>
                                    {college.description}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}


                {/* Buttons Section */}
                <Box sx={{ mt: 5, display: 'flex', justifyContent: 'space-between', backgroundColor: '#fff', }}>
                    {/* Explore More Button */}
                    <Button
                        variant="outlined"
                        sx={{ fontSize: { xs: '14px', sm: '16px' }, fontWeight: 600, width: { xs: '100%', sm: 'auto', md: '60%' }, borderRadius: '30px', mb: 2 }}
                        onClick={() => window.location.href = 'https://www.getmycollege.com/colleges/top-pu-colleges-in-bangalore'}
                    >
                        Explore More
                    </Button>

                    {/* Download Button */}
                    <Button
                        variant="contained"
                        sx={{ fontSize: { xs: '14px', sm: '16px' }, fontWeight: 600, width: { xs: '100%', sm: 'auto' }, ml: 3, borderRadius: '10px', mb: 2 }}
                        onClick={handleDownload}
                    >
                        Download
                    </Button>
                </Box>
            </Grid>
        </Grid >
    );
};

export default Aboutgood;
