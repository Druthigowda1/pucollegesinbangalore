import { Grid, Typography, Box } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import React, { useState, useEffect } from 'react';
import banner from '../../images/banner-image.png';

const textVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 1, ease: 'easeOut' } },
    exit: { opacity: 0, x: -50, transition: { duration: 1, ease: 'easeIn' } },
};

const cards = [
    { title: 'Exploring Commerce Academics' },
    { title: 'Foundation for Innovation and Discovery' }
];

const Banner = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prevIndex) => (prevIndex + 1) % cards.length);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    return (
        <Grid
            container
            spacing={0}
            sx={{
                position: 'relative',
                backgroundImage: `url(${banner})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: { md: '55vh', sm: '20vh', xs: '35vh' }, // Adjust height for mobile
                width: '100%',
                display: 'flex',
                flexDirection: { md: 'row', xs: 'column' },
                p: { md: '140px 40px', xs: '40px 20px', sm: '60px 30px' }, // Adjust padding for mobile
                alignItems: 'center',
                justifyContent: 'left',
            }}
        >
            {/* Background Video */}

            {/* Dark Overlay */}


            {/* Animated Content */}
            <AnimatePresence mode="wait">
                <Box
                    key={index}
                    component={motion.div}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    variants={textVariants}
                    sx={{
                        textAlign: 'left',
                        zIndex: 2,
                        color: '#000',
                        backgroundColor: 'rgba(140, 149, 171, 0.5)',
                        padding: 2,
                        borderRadius: 2,
                        maxWidth: '600px',
                        position: 'relative'
                    }}
                >
                    <Typography
                        component={motion.h4}
                        variants={textVariants}
                        variant="h4"
                        sx={{ fontWeight: 'bold', mb: 2, color: 'black', fontSize: { xs: '20px', md: '28px', sm: '30px' } }}
                    >
                        {cards[index].title}
                    </Typography>
                </Box>
            </AnimatePresence>
        </Grid>
    );
};

export default Banner;
