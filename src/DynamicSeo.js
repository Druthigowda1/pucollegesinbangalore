import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import pageData from "./Data.js";

const DynamicSeo = () => {
  const location = useLocation();
  const [seoData, setSeoData] = useState(null);

  useEffect(() => {
    const currentPath = location.pathname;

    console.log("Current Path:", currentPath);  // Debugging log

    let data = pageData[currentPath] || pageData["/"]; // Fallback to home page
    console.log("Fetched SEO Data:", data);  // Debugging log

    setSeoData(data || null);
  }, [location.pathname]);

  useEffect(() => {
    if (seoData) {
      console.log("Applying SEO Data:", seoData); // Debugging log

      const {
        title, description, keywords, canonical,
        ogTitle, ogDescription, ogUrl, ogImage,
        twitterTitle, twitterDescription, twitterImage,
        favicon
      } = seoData;

      document.title = title || "Default Title";

      const setMetaTag = (name, property, content) => {
        if (!content) return;
        let meta = document.querySelector(`meta[${property}='${name}']`);
        if (!meta) {
          meta = document.createElement("meta");
          meta.setAttribute(property, name);
          document.head.appendChild(meta);
        }
        meta.setAttribute("content", content);
      };

      setMetaTag("description", "name", description);
      setMetaTag("keywords", "name", keywords);
      setMetaTag("og:title", "property", ogTitle);
      setMetaTag("og:description", "property", ogDescription);
      setMetaTag("og:url", "property", ogUrl);
      setMetaTag("og:image", "property", ogImage);
      setMetaTag("twitter:title", "name", twitterTitle);
      setMetaTag("twitter:description", "name", twitterDescription);
      setMetaTag("twitter:image", "name", twitterImage);

      let linkCanonical = document.querySelector("link[rel='canonical']");
      if (!linkCanonical) {
        linkCanonical = document.createElement("link");
        linkCanonical.setAttribute("rel", "canonical");
        document.head.appendChild(linkCanonical);
      }
      linkCanonical.setAttribute("href", canonical || "");

      if (favicon) {
        let linkFavicon = document.querySelector("link[rel='icon']");
        if (!linkFavicon) {
          linkFavicon = document.createElement("link");
          linkFavicon.setAttribute("rel", "icon");
          document.head.appendChild(linkFavicon);
        }
        linkFavicon.setAttribute("href", favicon);
      }
    }
  }, [seoData]);

  return null;
};

export default DynamicSeo;
