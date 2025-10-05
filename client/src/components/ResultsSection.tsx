import { Card } from "@/components/ui/card";
import { CaseCard } from "./CaseCard";
import type { LegalCase } from "@shared/schema";
import { Search } from "lucide-react";

interface ResultsSectionProps {
  cases: LegalCase[];
  isLoading?: boolean;
}

export function ResultsSection({ cases, isLoading }: ResultsSectionProps) {
  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="text-center py-12">
          <p className="text-muted-foreground">Searching cases...</p>
        </div>
      </Card>
    );
  }

  if (cases.length === 0) {
    return (
      <Card className="p-6">
        <div className="text-center py-12">
          <Search className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <p className="text-muted-foreground" data-testid="text-no-results">
            No cases found. Try different search terms or filters.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <p className="text-sm font-medium text-primary mb-4" data-testid="text-result-count">
        Found {cases.length} {cases.length === 1 ? 'case' : 'cases'}
      </p>
      
      <div className="space-y-4">
        {cases.map((caseItem) => (
          <CaseCard key={caseItem.id} case={caseItem} />
        ))}
      </div>
    </Card>
  );
}
