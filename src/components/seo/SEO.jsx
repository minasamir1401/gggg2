import React from "react";
import { Helmet } from "react-helmet-async";

const SEO = ({ 
  title = "Mina Samir | Full Stack Developer & Web Scraper", 
  description = "I'm a Full Stack Developer with severe expertise in building dynamic end-to-end applications and solving heavy data extraction tasks through powerful Web Scraping techniques.", 
  url = "https://portfolio-18f21.web.app",
  image = "https://portfolio-18f21.web.app/og-preview.png",
  author = "Mina Samir",
  twitterUsername = "@minasamir1401",
  language = "en"
}) => {
  const personStructuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": author,
    "alternateName": "مينا سمير",
    "url": url,
    "sameAs": [
      "https://www.linkedin.com/in/mina-samir",
      "https://github.com/minasamir1401"
    ],
    "jobTitle": "Full Stack Developer & Web Scraping Expert",
    "image": image,
    "description": description,
    "gender": "Male",
    "nationality": {
      "@type": "Country",
      "name": "Egypt"
    },
    "knowsAbout": ["React", "Node.js", "Python", "Web Scraping", "Selenium", "Puppeteer", "Next.js", "MongoDB", "JavaScript", "TypeScript"],
    "worksFor": {
      "@type": "Organization",
      "name": "Freelance"
    }
  };

  const websiteStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "url": url,
    "name": title,
    "potentialAction": {
      "@type": "SearchAction",
      "target": `${url}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  };

  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": url
      }
    ]
  };

  return (
    <Helmet>
      <html lang={language} />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content="مينا سمير, مينا سمير مبرمج, مبرمج فول استاك, ويب سكرابينج, استخراج البيانات مصر, مطور ريأكت, مطور ويب, فري لانسر برمجة, Mina Samir, Full Stack Developer, Web Scraping Egypt, React Developer Cairo, Python Automation, Selenium Expert" />
      <meta name="robots" content="index, follow" />
      <meta name="language" content={language} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Mina Samir Portfolio" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={twitterUsername} />
      <meta name="twitter:creator" content={twitterUsername} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Structured Data JSON-LD */}
      <script type="application/ld+json">{JSON.stringify(personStructuredData)}</script>
      <script type="application/ld+json">{JSON.stringify(websiteStructuredData)}</script>
      <script type="application/ld+json">{JSON.stringify(breadcrumbStructuredData)}</script>
    </Helmet>
  );
};

export default SEO;
