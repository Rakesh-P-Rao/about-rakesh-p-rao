export const profile = {
  name: "Rakesh P Rao",
  role: "Software Engineer",
  company: "Kognivera IT Solutions",
  location: "Bengaluru, Karnataka, India",
  since: "February 2024",
  email: "mailingrakeshrao@gmail.com",
  linkedin: "https://www.linkedin.com/in/rakesh-p-rao-a47644251",
  resume: "/Resume_2026_Rakesh_P_Rao.pdf",
  stack: "React.js, Next.js, TypeScript, Node.js",
};

export const projects = [
  {
    title: "Apple Pay payment integration for Liverpool",
    date: "Sep 2026 – present",
    summary:
      "Added Apple Pay as a new payment method on Liverpool's existing e-commerce site, with support across five Next.js micro frontend apps: My Account, checkout, the thank-you page, cart and the product detail page. I redesigned the payment selector modal to the client's Figma designs, using CMS-managed content where needed, built reusable Storybook components for Apple Pay and loaded the Apple Pay button with the Apple Pay SDK. I also added and updated NestJS endpoints in the BFF layer, completed domain verification and merchant validation using the backend API provided by the team, and debugged issues through GCP logs.",
    tags: ["React.js", "Next.js", "Micro frontends", "Storybook", "NestJS", "BFF", "Apple Pay SDK", "Contentstack", "Figma", "GCP"],
  },
  {
    title: "Apple Livestore multisite for Liverpool",
    date: "Dec 2025 – Aug 2026",
    summary:
      "Built and integrated a new multisite on the Liverpool e-commerce platform for Apple products. I worked mainly on the front end in React.js and Next.js within a micro frontend architecture: Storybook components wired to live data, and Figma designs turned into responsive UI that met UX and business requirements. I also added and updated NestJS endpoints in the BFF layer to support front-end data needs and integrated Contentstack-managed content.",
    tags: ["React.js", "Next.js", "Micro frontends", "Storybook", "NestJS", "BFF", "Contentstack", "Figma"],
  },
  {
    title: "Gift registry for Liverpool",
    date: "Apr–Sep 2025",
    summary:
      "Worked on the user and admin portals of the gift registry module, which lets shoppers gift products on the Liverpool site. I fixed UI bugs and improved front-end functionality.",
    tags: ["React.js"],
  },
  {
    title: "BYD service portal (proof of concept)",
    date: "Jan–Mar 2025",
    summary:
      "Built an admin portal for vehicle service management. Staff scan a QR code to look up a vehicle by VIN and see the vehicle and customer details. I built front-end features in React.js and backend APIs with Node.js and Express.js.",
    tags: ["React.js", "Node.js", "Express.js"],
  },
  {
    title: "Totalplay",
    date: "2024",
    summary:
      "Learned e-commerce architecture and the end-to-end development workflow, then trained on Salesforce B2C Commerce and earned the developer certification.",
    tags: ["Salesforce B2C Commerce"],
  },
];

export const skills = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "HTML", "CSS"] },
  { group: "Frontend", items: ["React.js", "Next.js", "Storybook"] },
  { group: "Backend", items: ["Node.js", "Express.js", "NestJS"] },
  {
    group: "Tools and practices",
    items: [
      "Micro frontend architecture",
      "Salesforce B2C Commerce Cloud",
      "Figma",
      "Contentstack",
      "Git and GitHub",
      "Postman",
      "Jira",
      "Azure DevOps",
      "Google Cloud Platform (logs)",
    ],
  },
];

export const training = [
  {
    date: "Oct–Nov 2025",
    title: "Company training in TypeScript, micro frontend architecture and Next.js",
    note: "",
  },
  {
    date: "2024",
    title: "Salesforce B2C Commerce Cloud Developer certification",
    note: "",
  },
  {
    date: "2023",
    title: "Full-stack web development training at JSpiders",
    note: "Covered HTML, CSS, JavaScript, React.js, Node.js and SQL.",
  },
];