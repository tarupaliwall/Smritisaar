import { Card } from "@/components/ui/card";
import { Keyboard, Brain, Filter, List, FileText } from "lucide-react";

interface MLPipelineProps {
  activeStep: number;
}

export function MLPipeline({ activeStep }: MLPipelineProps) {
  const steps = [
    { icon: Keyboard, title: "Input", desc: "Query received", testId: "step-input" },
    { icon: Brain, title: "Analysis", desc: "ML Processing", testId: "step-analysis" },
    { icon: Filter, title: "Filtering", desc: "Apply filters", testId: "step-filtering" },
    { icon: List, title: "Results", desc: "Case matching", testId: "step-results" },
    { icon: FileText, title: "Summary", desc: "Final output", testId: "step-summary" },
  ];

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-primary mb-6" data-testid="text-pipeline-title">
        ML Pipeline Status
      </h3>
      
      <div className="relative">
        <div className="absolute top-10 left-0 right-0 h-1 bg-border -z-10" />
        
        <div className="flex justify-between items-start">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isActive = idx <= activeStep;
            
            return (
              <div key={idx} className="flex flex-col items-center w-20" data-testid={step.testId}>
                <div
                  className={`w-20 h-20 rounded-full flex items-center justify-center border-4 transition-all ${
                    isActive
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card text-primary border-border"
                  }`}
                >
                  <Icon className="h-8 w-8" />
                </div>
                <p className="mt-3 font-semibold text-sm text-center text-primary">
                  {step.title}
                </p>
                <p className="text-xs text-center text-muted-foreground">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
