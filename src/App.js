import React from "react";
import { Grid } from "@mui/material";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

// Import Components
import Home from "./component/Home";
import Academics from "./component/academics/Academics";
import Commerce from "./component/commerce/Commerce";
import Arts from "./component/arts/Arts";
import Admission1 from "./component/admissions/Admission1";
import Besthome from './bestpucollege/Besthome'
import Forscience from "./forscience/Forscience";
import Integrated from "./integrated/Integrated";
import Forcommerce from "./forcommerce/Forcommerce";
import Forarts from './forart/Forarts'
import Cbsc from './cbsc/Cbsc'
import Goodpucollege from './goodpucollege/Goodpucollege'
import Blog from './component/blogs/Blog'
import Forall from './component/blogs/forallblogs/Forall'
import Goodpu from "./component/blogs/goodpucollege/Goodpu";
import DynamicSeo from './DynamicSeo';

function App() {
  return (
    <Grid sx={{ overflowX: "hidden" }}>
      <BrowserRouter>
        <DynamicSeo />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/science-page" element={<Academics />} />
          <Route path="/commerce-page" element={<Commerce />} />
          <Route path="/arts-page" element={<Arts />} />
          <Route path="/admission-page" element={<Admission1 />} />
          <Route path="/blog-page" element={<Blog />} />

          {/* subpages */}
          <Route path="/best-pu-colleges-in-bangalore" element={<Besthome />} />
          <Route path="/best-pu-colleges-in-bangalore-for-science" element={<Forscience />} />
          <Route path="/best-integrated-pu-colleges-in-bangalore" element={<Integrated />} />
          <Route path="/best-pu-colleges-in-bangalore-for-commerce" element={<Forcommerce />} />
          <Route path="/best-arts-pu-colleges-in-bangalore" element={<Forarts />} />
          <Route path="/cbse-pu-colleges-in-bangalore" element={<Cbsc />} />
          <Route path="/good-pu-colleges-in-bangalore" element={<Goodpucollege />} />

          {/* blogs */}
          <Route path="/blog-page/top-10-pu-colleges-in-bangalore" element={<Forall />} />
          <Route path="/blog-page/good-pu-colleges-in-bangalore-for-science" element={<Goodpu />} />

        </Routes>
      </BrowserRouter>
    </Grid>
  );
}

export default App;
