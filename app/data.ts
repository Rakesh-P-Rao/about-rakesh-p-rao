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
      "Added Apple Pay as a new payment method on Liverpool's existing e-commerce site. I redesigned the payment selector modal to the client's Figma designs and rolled Apple Pay out across My Account, checkout, the thank-you page, cart and the product detail page. On the front end I built reusable Storybook components and rendered the Apple Pay button with the Apple Pay SDK. I extended the BFF layer, updating existing calls and adding new ones where needed. I also completed the Apple Pay web setup, including domain verification and merchant validation, working against backend APIs provided by the team, and used the CMS for managed content. When issues came up, I traced them through GCP logs.",
    tags: ["React.js", "Storybook", "BFF", "Apple Pay SDK", "Contentstack", "Figma", "GCP"],
  },
  {
    title: "Apple Livestore multisite for Liverpool",
    date: "Dec 2025 – Aug 2026",
    summary:
      "Built and integrated a new multisite on the Liverpool e-commerce platform for Apple products. I worked mainly on the front end: Storybook components wired to live data, and Figma designs turned into responsive UI that met UX and business requirements. I also worked on the BFF layer to support front-end data needs and brought in Contentstack-managed content.",
    tags: ["React.js", "Storybook", "BFF", "Contentstack", "Figma"],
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
      "Google Cloud Platform (logs)",
    ],
  },
];