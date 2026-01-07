// Inside Bestpuhome.js
import Bbanner from './Bbanner';
import Header from '../component/Header'
import Bheader from './Bheader'
import Aboutb from './Aboutb';
import Institutes from './Institutes';
import Colleges from './Colleges'
import Footer from '../component/Footer'
import { Grid, Fab, useScrollTrigger } from '@mui/material';
// import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowCircleUpIcon from '@mui/icons-material/ArrowCircleUp';
import Fade from '@mui/material/Fade';
import PropTypes from 'prop-types';
import Factors from './Factors'
import WhyChooseUs from './Whyus';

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
const Bestpuhome = (props) => {
  return <div>
    <div id="back-to-top-anchor" />
    <Bheader />
    {/* <Header/> */}
    <Bbanner />
    <Aboutb />
    <Factors />
    <Colleges />
    <WhyChooseUs />

    <Institutes />
    <ScrollTop {...props}>
      <Fab size='small' aria-label='scroll back to top' sx={{ backgroundColor: 'white' }} >
        <ArrowCircleUpIcon sx={{ fontSize: '50px', color: '#01234c' }} />
      </Fab>
    </ScrollTop>
    <Footer />
  </div>;
};
export default Bestpuhome;
