

import React, { useEffect, useState } from "react";
import Header from '../component/Header'
import Banner from './Banner'
import Footer from './Footer'
import About from './About'
import Colleges from './Colleges'
import Stream from './Stearm'
import Whyus from './Whyus'
import AutoPopup from '../component/AutoPopup';
import { Grid, Fab, useScrollTrigger, CircularProgress } from '@mui/material';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
// import ArrowCircleUpIcon from '@mui/icons-material/ArrowCircleUp';
import Fade from '@mui/material/Fade';
import PropTypes from 'prop-types';
import Chatbot from './Chatbot'

function ScrollTop(props) {
  const { children, window, progress } = props;

  const trigger = useScrollTrigger({
    target: window ? window() : undefined,
    disableHysteresis: true,
    threshold: 100,
  });

  const handleClick = (event) => {
    const anchor = (event.target.ownerDocument || document).querySelector('#back-to-top-anchor');
    if (anchor) {
      anchor.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <Fade in={trigger}>
      <div
        onClick={handleClick}
        role="presentation"
        style={{
          position: 'fixed',
          bottom: 16,
          right: 16,
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Fab size='large' aria-label='scroll back to top' sx={{ position: 'relative' }}>
          {/* Circular Progress */}
          <CircularProgress
            variant="determinate"
            value={progress}
            size={56}
            thickness={4}
            sx={{
              position: 'absolute',
              color: '#004e6a',
              zIndex: -1,
            }}
          />
          <ArrowUpwardIcon sx={{ fontSize: '30px', color: '#f53b11' }} />
        </Fab>
      </div>
    </Fade>
  );
}

ScrollTop.propTypes = {
  children: PropTypes.element.isRequired,
  window: PropTypes.func,
  progress: PropTypes.number.isRequired,
};

const Home = (props) => {
  const [isAutoPopupOpen, setIsAutoPopupOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleOpenAutoPopup = () => {
    const formSubmitted = sessionStorage.getItem("formSubmitted") === "yes";
    if (!formSubmitted) {
      setIsAutoPopupOpen(true);
    }
  };

  const handleCloseAutoPopup = () => {
    setIsAutoPopupOpen(false);
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      handleOpenAutoPopup();
    }, 5000);

    return () => clearTimeout(timeout);
  }, []);

  // Track Scroll Progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollY / scrollHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Grid item sx={{ overflowX: 'hidden', }}>
      <div id="back-to-top-anchor" />
      <Header />
      <Banner />
      <About />
      <Colleges />
      <Whyus />
      <Chatbot />
      <Stream />

      <ScrollTop {...props} progress={scrollProgress}>
        <Fab size='large' aria-label='scroll back to top'>
          <ArrowUpwardIcon sx={{ fontSize: '10px' }} />
        </Fab>
      </ScrollTop>
      <AutoPopup
        isOpen={isAutoPopupOpen}
        onClose={handleCloseAutoPopup}
        leadFlag="Organic"
      />
      <Footer />
    </Grid>
  );
};

export default Home;

