export const profile = {
  name: "Rakesh P Rao",
  role: "Software Engineer",
  company: "Kognivera IT Solutions",
  location: "Bengaluru, Karnataka, India",
  since: "February 2024",
  email: "mailingrakeshrao@gmail.com",
  resume: "/Resume_2026_Rakesh_P_Rao.pdf",
  stack: "React.js, Next.js, TypeScript, Node.js",
};

export const projects = [
  {
    title: "Apple Pay payment integration for Liverpool",
    date: "Sep 2026 – present",
    summary:
      "Adding Apple Pay as a new payment method on the existing Liverpool website. I redesigned the look and feel of the payment selector modal and added Apple Pay support across the apps that need it: My Account, checkout, the thank-you page, cart and the product detail page. I updated the BFF layer for existing and new calls, built new Storybook components for Apple Pay, and loaded the Apple Pay button with the Apple Pay SDK. I also handled the Apple Pay setup steps, domain verification and merchant validation, using the backend API provided by the team. Pages follow the client's Figma designs, with CMS content where needed.",
    tags: ["React.js", "Next.js", "Storybook", "BFF", "Contentstack", "Figma"],
  },
  {
    title: "Apple Livestore multisite for Liverpool",
    date: "Dec 2025 – Aug 2026",
    summary:
      "Built and integrated a new multisite on the Liverpool e-commerce platform for Apple products. I worked mainly on the front end: Storybook components wired to live data, and Figma designs turned into responsive UI that met UX and business requirements. I also added a BFF layer for front-end data needs and brought in Contentstack-managed content.",
    tags: ["React.js", "Next.js", "Storybook", "BFF", "Contentstack", "Figma"],
  },
  {
    title: "Professional development",
    date: "Oct–Nov 2025",
    summary:
      "Completed company training in TypeScript, micro frontend architecture and Next.js to prepare for upcoming projects.",
    tags: ["TypeScript", "Micro frontends", "Next.js"],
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
      "Learned e-commerce architecture and the end-to-end development workflow, then trained on Salesforce B2C Commerce and earned the developer certification at the end of the year.",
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
    ],
  },
];