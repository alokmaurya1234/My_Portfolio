import SectionHeading from "@/components/ui/SectionHeading";
import { processSteps } from "@/content/process";
import ProcessRoad from "./ProcessRoad";

interface ProcessProps {
  index: number;
}

export default function Process({ index }: ProcessProps) {
  return (
    <section id="process" className="py-24 md:py-36">
      <div className="container-page">
        <SectionHeading
          index={index}
          sticker="laptop"
          label="Process"
          title={
            <>
              How a project <span className="accent text-brand">comes together.</span>
            </>
          }
        />

        <ProcessRoad steps={processSteps} />
      </div>
    </section>
  );
}
