import type { Profile } from "@/types";

export const profile: Profile = {
  name: "Marjo Catibod",
  title: "IT Student | Aspiring Web Developer & Network Engineer",
  tagline:
    "Fourth-year BSIT student from General Trias, Cavite, looking for an OJT placement where I can contribute to web development and networking work while learning from a team.",
  location: "General Trias, Cavite, Philippines",
  academicStatus: "Fourth-year BSIT student",
  availability: "Open for OJT Opportunities",
  image: {
    src: "/images/portrait.jpg",
    alt: "Portrait of Marjo Catibod",
    isPlaceholder: false,
  },
  // Place the existing catibod_resume.pdf at public/documents/catibod_resume.pdf.
  resume: {
    href: "/documents/catibod_resume.pdf",
    fileName: "catibod_resume.pdf",
  },
  bio: [
    "I'm a fourth-year BSIT student at National College of Science and Technology, based in General Trias, Cavite. I'm looking for an on-the-job training (OJT) opportunity where I can apply what I've learned and keep growing.",
    "I wrote my first line of code in 2019, and since then I've built web applications for school and personal projects. I enjoy working across the stack, and I'm currently putting more time into Next.js and TypeScript.",
    "On the networking side, I've practiced configuring and troubleshooting networks in Cisco Packet Tracer labs, including VLANs, DHCP, and routing and switching. I also enjoy the coordination side of projects: in our thesis project, Levictas, I served as Project Manager and System Analyst, handling team coordination, system analysis, and documentation.",
    "I'm eager to learn from experienced teams and contribute where I can.",
  ],
  highlights: [
    {
      title: "OJT-ready",
      text: "Fourth-year BSIT student at National College of Science and Technology, available for on-the-job training.",
    },
    {
      title: "Web development",
      text: "Building web applications for academic and personal projects, with a growing focus on Next.js and TypeScript.",
    },
    {
      title: "Networking",
      text: "Practical lab experience in Cisco Packet Tracer: VLANs, DHCP, routing and switching, and troubleshooting.",
    },
    {
      title: "Coordination and documentation",
      text: "Project management, system analysis, and documentation experience from our thesis project.",
    },
  ],
  interests: ["Web development", "Computer networking", "Embedded systems (Arduino)"],
  strengths: ["Willingness to learn", "Team coordination", "System analysis and documentation"],
};
