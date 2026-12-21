import Image from "next/image";
import type { Technology } from "@/data/tech-stack";

interface TechStackListProps {
  technologies: Technology[];
}

export function TechStackList({ technologies }: TechStackListProps) {
  return (
    <ul className="tech-list">
      {technologies.map((technology) => (
        <li key={technology.name} className="tech-item">
          <Image src={technology.logo} alt="" width={32} height={32} className="tech-logo" />
          <span>{technology.name}</span>
        </li>
      ))}
    </ul>
  );
}
