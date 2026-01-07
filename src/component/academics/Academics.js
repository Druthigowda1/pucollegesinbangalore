import React from 'react'
import Header from '../Header'
import Sciencebanner from '../academics/Sciencebanner'
import Footer from '../Footer'
import Career from './Career'
import AcademicsPage from './AcademicsPage'
import Subjects from './Subjects'
import { Grid, Fab, useScrollTrigger } from '@mui/material';
// import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowCircleUpIcon from '@mui/icons-material/ArrowCircleUp';
import Fade from '@mui/material/Fade';
import PropTypes from 'prop-types';

function ScrollTop(props) {
  const { children, window } = props;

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
          zIndex: 1000 // Ensure it stays on top
        }}
      >
        {children}
      </div>
    </Fade>
  );
}

ScrollTop.propTypes = {
  children: PropTypes.element.isRequired,
  window: PropTypes.func,
};
const Academics = (props) => {
  return (
    <div>
      <Header />
      <Sciencebanner />
      <AcademicsPage />
      <Subjects />
      <Career />
      <ScrollTop {...props}>
        <Fab size='small' aria-label='scroll back to top' sx={{ backgroundColor: 'white' }} >
          <ArrowCircleUpIcon sx={{ fontSize: '50px', color: '#31331a' }} />
        </Fab>
      </ScrollTop>
      <Footer />
    </div>
  )
}

export default Academics