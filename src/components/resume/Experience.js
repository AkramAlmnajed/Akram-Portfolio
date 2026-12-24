import React from "react";
import { motion } from "framer-motion";
import ResumeCard from "./ResumeCard";

const experienceData = [
  {
    title: "Full-Stack Developer",
    company: "VIP Car Rental",
    period: "May 2026 - Present",
    employmentType: "Full-time",
    location: "Dubai-based group, Damascus office",
    highlights: [
      "Build and maintain 6 production platforms in React.js, Laravel, PHP and WordPress for a Dubai car-rental group: public booking sites, internal admin panels and mobile interfaces.",
      "Rebuilt one platform solo as a headless Laravel 12 API with a React/TypeScript CMS and a prerendered React site: 1,072 pages in 8 languages, ~970 back-end tests plus Playwright suites, Lighthouse mobile 94-96.",
      "Built AI features into the CMS (translation into 7 languages and a writing assistant with a facts guard), cut one page's database queries from 1,189 to 449 and main JavaScript from 755 KB to 247 KB, and resolve production issues with Sentry monitoring.",
    ],
  },
  {
    title: "Full-Stack Developer",
    company: "Shahek",
    period: "Dec 2025 - May 2026",
    employmentType: "Full-time, On-site",
    location: "Damascus, Syria",
    highlights: [
      "Delivered a full-stack product end to end across versions 1 and 2 (~6 months) — a React Native mobile app, a React.js dashboard, and a Laravel (PHP) REST API — from Figma design to production.",
      "Containerized the stack with Docker and built a CI/CD pipeline for automated builds and deployment, and integrated generative-AI image models with a real-time chat feature over WebSockets on a microservices architecture.",
      "Diagnosed and resolved performance bottlenecks across the stack, cutting load times by ~45%; also hardened the company's WordPress site against fraud and phishing and developing an AI chatbot.",
    ],
  },
  {
    title: "Front-End Web Developer",
    company: "Thiqa Education",
    period: "Oct 2025 - Present",
    employmentType: "Remote, Part-Time",
    location: "UAE",
    highlights: [
      "Contributing to the front-end development of Version 1 of an online school platform using React.js and TypeScript within a structured engineering team.",
      "Integrating front-end components with an Express.js backend and Odoo, handling API connectivity and data flow across the platform's full-stack architecture.",
      "Collaborating remotely in code reviews and Agile delivery cycles while maintaining shared standards for quality and maintainability.",
    ],
  },
  {
    title: "React.js / Next.js Developer",
    company: "Freelance",
    period: "Apr 2023 - Present",
    employmentType: "Contract",
    location: "Damascus, Syria",
    highlights: [
      "Planned and delivered 5+ production-ready applications using React.js, Next.js, and TypeScript across booking platforms, real-time tools, and enterprise dashboards.",
      "Built reusable component libraries and integrated REST APIs from ASP.NET, Spring Boot, and Laravel backends using Axios with consistent async patterns.",
      "Applied Feature-Sliced Design (FSD), modular architecture, and performance techniques such as lazy loading, code splitting, and memoization.",
    ],
  },
  {
    title: "Volunteer React.js Developer",
    company: "Reparametrize Foundation",
    period: "Jun 2023 - Present",
    employmentType: "Volunteer",
    location: "Damascus, Syria",
    highlights: [
      "Collaborated with a volunteer engineering team to build the Emergency Assistance Map Platform for communities in conflict-affected regions.",
      "Developed interactive map components with real-time data integration and responsive behavior for low-bandwidth environments.",
      "Participated in code reviews and maintained shared quality standards in an Agile team workflow.",
    ],
  },
  {
    title: "Front-End Web Developer Intern",
    company: "90Soft & Fractals Company",
    period: "Aug 2023 - Nov 2023",
    employmentType: "Internship",
    location: "Damascus, Syria",
    highlights: [
      "Contributed production front-end components in React.js applications and integrated Laravel-backed RESTful APIs.",
      "Improved UI rendering performance and gained practical exposure to collaborative engineering ceremonies and code reviews.",
    ],
  },
];

const Experience = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      className="w-full flex flex-col gap-10"
    >
      <div>
        <div className="mt-2 w-full flex flex-col">
          {experienceData.map((item) => (
            <ResumeCard
              key={item.company + item.period}
              title={item.title}
              company={item.company}
              period={item.period}
              employmentType={item.employmentType}
              location={item.location}
              highlights={item.highlights}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Experience;
