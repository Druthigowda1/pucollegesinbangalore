// Inside Bestpuhome.js
import Bbanner from './Bbanner';
import Header from '../component/Header'
import Bheader from './Bheader'
import Aboutb from './Aboutb';
import Guidelines from './Guidelines';
import Prospect from './Prospect'
import Footer from '../component/Footer'
import Factors from './Factors';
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
    const anchor = document.querySelector('#back-to-top-anchor');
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

const Forscience = (props) => {
  return <div>
    <div id="back-to-top-anchor" />
    <Bheader />
    <Bbanner />
    <Aboutb />
    <Prospect />
    <Guidelines />
    <Factors />
    <ScrollTop {...props}>
      <Fab
        size="small"
        aria-label="scroll back to top"
        sx={{
          backgroundColor: 'white',
          transition: '0.3s',
          '&:hover': { backgroundColor: '#2b8cb5', color: 'white' },
        }}
      >
        <ArrowCircleUpIcon sx={{ fontSize: '50px', color: '#2b8cb5', transition: '0.3s' }} />
      </Fab>
    </ScrollTop>
    <Footer />
    {/* <Testing /> */}
  </div>;
};
export default Forscience;
