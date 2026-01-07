// Inside Bestpuhome.js
import Bbanner from './Bbanner';
import Header from '../component/Header'
import Bheader from './Bheader'
import Aboutgood from './Aboutgood';
import Guidelines from './Guidelines';
import Prospect from './Prospect'
import Footer from '../component/Footer'

const Goodpucollege = () => {
  return <div>
    <Bheader />
    {/* <Header/> */}
    <Bbanner />
    <Aboutgood />
    <Prospect />
    <Guidelines />
    <Footer />

  </div>;
};
export default Goodpucollege;
