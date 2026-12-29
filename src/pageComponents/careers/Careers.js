"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/footer";
import MetaTags from "../../components/common/MetaTags";
import { ScrollProgressBar } from "../../components/common/ScrollMotion";
import CareersHero from "./CareersHero";
import CareersCulturePerks from "./CareersCulturePerks";
import CareersInterviewRoadmap from "./CareersInterviewRoadmap";
import CareersJobListings from "./CareersJobListings";
import CareersTalentPool from "./CareersTalentPool";
import CareersFAQ from "./CareersFAQ";
import { initialJobs, careersFaqs, careersConfig } from "../../data/careersData";

const Careers = () => {
  // Google Jobs structured data
  const jobPostingSchemas = initialJobs.map((job) => ({
    "@context": "https://schema.org/",
    "@type": "JobPosting",
    title: job.title,
    description: `${job.overview} Responsibilities: ${job.responsibilities.join(
      " "
    )} Requirements: ${job.requirements.join(" ")}`,
    identifier: {
      "@type": "PropertyValue",
      name: "SecureDApp",
      value: job.id,
    },
    datePosted: job.postedDate || "2026-03-01",
    validThrough: careersConfig.validThrough || "2027-06-30T23:59:59Z",
    employmentType: job.type.toLowerCase().includes("internship")
      ? "INTERN"
      : job.type === "Full-time"
      ? "FULL_TIME"
      : "CONTRACTOR",
    hiringOrganization: {
      "@type": "Organization",
      name: "SecureDApp",
      sameAs: "https://securedapp.io",
      logo: "https://securedapp.io/assets/images/securedapp-logo-dark.svg",
    },
    jobLocationType:
      job.location.toLowerCase().includes("remote") ||
      job.location.toLowerCase().includes("hybrid")
        ? "TELECOMMUTE"
        : undefined,
    applicantLocationRequirements:
      job.location.toLowerCase().includes("remote") ||
      job.location.toLowerCase().includes("hybrid")
        ? {
            "@type": "Country",
            name: "India",
          }
        : undefined,
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
    },
  }));

  const careerFaqSchema = {
    "@context": "https://schema.org/",
    "@type": "FAQPage",
    mainEntity: careersFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  // Pass via customSchema so MetaTags replaces the default site-wide FAQPage
  const metaData = {
    title: "Careers & Internships at SecureDApp: Build the Future of Web3 Security",
    desc: "Explore hybrid internship tracks in Marketing, Sales & Business Development, and Software Engineering (SDE-1) at SecureDApp with performance-based stipends.",
    keywords:
      "SecureDApp careers, Web3 internships, hybrid marketing intern, sales BD intern, SDE-1 hybrid, blockchain software engineering, crypto internships",
    url: "https://securedapp.io/careers",
    image: "/assets/images/ProductPages/ss/hero.webp",
    ogType: "website",
    customSchema: [...jobPostingSchemas, careerFaqSchema],
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="careers-page font-nunitoSans bg-primary dark:bg-secondary text-secondary dark:text-white transition-colors duration-200">
        <MetaTags data={metaData} />
        <ScrollProgressBar />
        <Navbar />

        <main id="main-content" className="relative z-10 pt-20">
          <CareersHero />
          <CareersCulturePerks />
          <CareersInterviewRoadmap />
          <CareersJobListings />
          <CareersTalentPool />
          <CareersFAQ />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
};

export default Careers;
