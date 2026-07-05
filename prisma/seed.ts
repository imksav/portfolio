import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Admin user
  const password = await bcrypt.hash(process.env.ADMIN_PASSWORD || "changeme123", 10);
  await prisma.user.upsert({
    where: { email: process.env.ADMIN_EMAIL || "imksav@gmail.com" },
    update: {},
    create: {
      name: "Keshav Bhandari",
      email: process.env.ADMIN_EMAIL || "imksav@gmail.com",
      password,
    },
  });

  // Profile
  await prisma.profile.create({
    data: {
      name: "Keshav Bhandari",
      tagline: "Data Analyst & Full-Stack Developer",
      bio: "Results-driven and detail-oriented Data Analyst with a strong background in computer science and hands-on experience in data analysis, visualization, and reporting. Proven ability to extract insights from complex data sets using tools like MS Excel, Power BI, SQL, and Python. Strong analytical thinker with experience in developing full-stack applications and visual dashboards. A quick learner passionate about turning data into actionable insights to drive business performance.",
      email: "imksav@gmail.com",
      location: "United Kingdom",
      linkedin: "https://linkedin.com/in/imksav",
      github: "https://github.com/imksav",
    },
  });

  // Skills
  const categories = [
    { name: "Data Analysis & Visualization", skills: ["Power BI", "Tableau", "Python (Pandas, NumPy)", "MS Excel"] },
    { name: "Programming Languages", skills: ["Python", "JavaScript", "HTML/CSS"] },
    { name: "Frameworks", skills: ["Node.js", "React.js", "Flutter"] },
    { name: "Databases", skills: ["SQL", "MongoDB", "MySQL Workbench", "Firebase"] },
    { name: "Tools", skills: ["Microsoft Office 365", "Google Suite", "Jira", "WordPress", "Photoshop"] },
    { name: "Cloud & Infrastructure", skills: ["AWS (Educate)", "Git"] },
  ];

  for (let i = 0; i < categories.length; i++) {
    const cat = categories[i];
    await prisma.skillCategory.create({
      data: {
        name: cat.name,
        order: i,
        skills: { create: cat.skills.map((name) => ({ name })) },
      },
    });
  }

  // Projects
  await prisma.project.createMany({
    data: [
      {
        title: "E-commerce Website",
        description:
          "Built a complete online shopping platform with billing, product filtering, and admin analytics dashboard.",
        techStack: ["PHP", "HTML", "CSS", "Bootstrap"],
        githubUrl: "https://github.com/imksav/ecommerce",
        order: 0,
      },
      {
        title: "Offline Blog App",
        description:
          "Built an offline blogging mobile app with CRUD, search, and multi-delete features, using local data storage.",
        techStack: ["Flutter", "SQFLite"],
        githubUrl: "https://github.com/imksav/my_blog_app",
        order: 1,
      },
    ],
  });

  // Experience
  await prisma.experience.createMany({
    data: [
      {
        role: "IT Manager",
        organization: "Prithwi Secondary Boarding School",
        startDate: new Date("2020-04-01"),
        endDate: new Date("2023-12-01"),
        bullets: [
          "Analysed and optimized IT systems, streamlining data processes and improving digital infrastructure.",
          "Led integration of digital tools to improve data-driven decision-making across departments.",
          "Implemented dashboards and tech support workflows, improving issue-resolution speed by 35%.",
        ],
        order: 0,
      },
      {
        role: "AWS Educate Student Ambassador",
        organization: "Amazon Web Services",
        startDate: new Date("2020-04-01"),
        endDate: new Date("2021-04-01"),
        bullets: [
          "Conducted workshops and webinars on AWS services and cloud-based data analytics.",
          "Promoted AWS Educate to 300+ students, increasing cloud literacy and data awareness.",
          "Supported learners in hands-on labs for data processing and analysis using AWS tools.",
        ],
        order: 1,
      },
      {
        role: "Head of Examination Department",
        organization: "National Integrated College",
        startDate: new Date("2019-05-01"),
        endDate: new Date("2021-01-01"),
        bullets: [
          "Designed automated systems to track student performance, exam records, and trends.",
          "Prepared analytical reports from assessment data to assist academic decision-making.",
          "Improved data accuracy and reduced manual errors by implementing digital tools.",
        ],
        order: 2,
      },
      {
        role: "President",
        organization: "Himalayan Club de'Scientia",
        startDate: new Date("2017-08-01"),
        endDate: new Date("2019-08-01"),
        bullets: [
          "Led science-based initiatives, managing data collection for experiments and presenting insights.",
          "Organised STEM events, with a focus on data-driven experiments and tech demos.",
        ],
        order: 3,
      },
    ],
  });

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
