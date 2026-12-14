import type { SkillCategory } from "@/types";

/**
 * Skill inventory from the source data.
 *
 * Proficiency labels are intentionally NOT assigned yet. The spec says labels must reflect
 * demonstrated ability, so set `level` per skill only after reviewing real project evidence:
 *   level: "Proficient" | "Intermediate" | "Basic" | "Currently Learning"
 * Skills without a level render without a badge.
 *
 * Technology icons are local SVG files in public/icons/tech/.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      { name: "JavaScript", icon: "/icons/tech/javascript.svg" },
      { name: "Vue.js", icon: "/icons/tech/vuedotjs.svg" },
      { name: "Tailwind CSS", icon: "/icons/tech/tailwindcss.svg" },
      { name: "Bootstrap CSS", icon: "/icons/tech/bootstrap.svg" },
      { name: "Styled Components", icon: "/icons/tech/styledcomponents.svg" },
      { name: "Prettier", icon: "/icons/tech/prettier.svg" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    skills: [
      { name: "MySQL", icon: "/icons/tech/mysql.svg" },
      { name: "Python", icon: "/icons/tech/python.svg" },
      { name: "PHP", icon: "/icons/tech/php.svg" },
      { name: "Laravel", icon: "/icons/tech/laravel.svg" },
    ],
  },
  {
    id: "fullstack",
    title: "Fullstack",
    skills: [{ name: "Next.js", icon: "/icons/tech/nextdotjs.svg" }],
  },
  {
    id: "tools",
    title: "Developer Tools",
    skills: [
      { name: "GitHub", icon: "/icons/tech/github.svg" },
      { name: "VS Code", icon: "/icons/tech/vscode.svg" },
      { name: "Discord", icon: "/icons/tech/discord.svg" },
      { name: "Figma", icon: "/icons/tech/figma.svg" },
      { name: "Adobe Photoshop", icon: "/icons/tech/photoshop.svg" },
      { name: "Adobe Lightroom", icon: "/icons/tech/lightroom.svg" },
      { name: "Anytype", icon: "/icons/tech/anytype.svg" },
      { name: "Arduino IDE", icon: "/icons/tech/arduino.svg" },
      { name: "Cisco Packet Tracer", icon: "/icons/tech/cisco.svg" },
    ],
  },
  {
    id: "ai",
    title: "AI-Assisted Coding",
    skills: [
      { name: "Claude", icon: "/icons/tech/claude.svg" },
      { name: "ChatGPT", icon: "/icons/tech/openai.svg" },
      { name: "DeepSeek", icon: "/icons/tech/deepseek.svg" },
      { name: "Gemini", icon: "/icons/tech/googlegemini.svg" },
      { name: "Antigravity CLI", icon: "/icons/tech/antigravity.svg" },
      { name: "GitHub Copilot (VS Code)", icon: "/icons/tech/githubcopilot.svg" },
      { name: "Freebuff", icon: "/icons/tech/freebuff.svg" },
    ],
  },
  {
    id: "other",
    title: "Other Languages / Embedded",
    skills: [
      { name: "C++", icon: "/icons/tech/cplusplus.svg" },
      { name: "Arduino (Embedded Systems)", icon: "/icons/tech/arduino.svg" },
    ],
  },
];
