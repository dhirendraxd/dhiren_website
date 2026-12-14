import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { assetPath } from '@/lib/assetPath';
const heroImage = assetPath('untitled-design.webp');
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import PreContactSection from "@/components/PreContactSection";
import ConnectSection from "@/components/ConnectSection";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import ScrollProgressBar from "@/components/ScrollProgressBar";

const homeSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Dhirendra Singh Dhami",
    alternateName: ["Dhiren"],
    jobTitle: "Digital Marketer, SEO Specialist, Youth Advocate, and Communication Trainer",
    description:
      "Kathmandu-based digital marketer specializing in growth for startups and social ventures. Combines SEO, social media, and campaign experience at Ctrl Bits and Paramendo Nepal with hands-on community, youth, and advocacy work to build relevant, people-centered strategies.",
    url: "https://dhirendrasinghdhami.com.np/",
    image: "https://dhirendrasinghdhami.com.np/optimized_images/untitled-design.webp",
    sameAs: [
      "https://www.linkedin.com/in/dhirendra-singh-dhami/",
      "https://github.com/dhirendraxd",
      "https://www.instagram.com/punny_pioneer/",
      "https://www.behance.net/dhirendraxd",
    ],
    knowsAbout: [
      "Digital Marketing",
      "Digital Marketing for Social Ventures",
      "Digital Marketing for Startups",
      "Search Engine Optimization",
      "Social Media Marketing",
      "Search Engine Marketing",
      "Graphic Design",
      "Marketing Strategy",
      "Community-Centered Marketing",
      "Marketing for Social Impact",
      "Content Strategy",
      "Campaign Analytics",
      "Communication Training",
      "Climate Action",
      "Climate Justice",
      "Digital Rights",
      "Internet Governance",
      "Youth Leadership",
      "Civic Engagement",
      "Civic Technology",
      "Sustainability",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Dhirendra Singh Dhami Portfolio",
    url: "https://dhirendrasinghdhami.com.np/",
    description:
      "Portfolio of Dhirendra Singh Dhami (Dhiren), a Kathmandu-based digital marketer combining SEO and campaign expertise with community experience to support startups and social ventures.",
  },
];

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    const targetId = location.hash.replace("#", "");

    if (!targetId) {
      return;
    }

    // Delay ensures the target section exists after route/page transitions.
    const timer = window.setTimeout(() => {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 80);

    return () => window.clearTimeout(timer);
  }, [location.hash]);

  return (
    <div id="home" className="min-h-screen bg-card scroll-mt-24">
      <Seo
        title="Dhirendra Singh Dhami (Dhiren) | Digital Marketer & SEO Specialist"
        description="Dhirendra Singh Dhami (Dhiren) combines SEO and campaign expertise with hands-on community experience to help startups and social ventures grow through relevant, people-centered digital marketing."
        canonicalPath="/"
        image={heroImage}
        imageAlt="Portrait illustration of Dhiren on the homepage"
        preloadImage={false}
        type="website"
        keywords={["Dhirendra Singh Dhami", "Dhiren", "digital marketer Nepal", "digital marketing for social ventures", "digital marketing for startups", "social venture marketing", "startup digital marketing", "SEO specialist", "social media marketing", "search engine marketing", "graphic design", "marketing strategy", "communication trainer", "youth advocacy", "climate justice", "digital rights", "internet governance"]}
        schema={homeSchema}
      />
      <ScrollProgressBar />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <PreContactSection />
      <ConnectSection />
      <Footer />
    </div>
  );
};

export default Index;
