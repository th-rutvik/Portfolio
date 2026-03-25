import { experiences } from "@/lib/siteData";
import ExperienceStickySection from "@/components/Experience/ExperienceStickySection";

export default function ExperiencePage() {
  return (
    <div className="relative">
      {experiences.map((item) => (
        <ExperienceStickySection
          key={`${item.company}-${item.role}-${item.start}`}
          item={item}
        />
      ))}
    </div>
  );
}
