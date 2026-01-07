// Inside Bestpuhome.js
import Cbscbanner from './Cbscbanner';
import Cbscheader from './Cbscheader'
import Aboutcbsc from './Aboutcbsc';
import Guidelines from './Guidelines';
import Prospect from './Prospect'
import Footer from '../component/Footer'

const Cbsc = () => {
  return <div>
    <Cbscheader />
    {/* <Header/> */}
    <Cbscbanner />
    <Guidelines />
    <Aboutcbsc />
    <Prospect />

    <Footer />
  </div>;
};
export default Cbsc;
