import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Calendar, Gavel, Languages } from "lucide-react";
import type { LegalCase } from "@shared/schema";

interface CaseCardProps {
  case: LegalCase;
}

export function CaseCard({ case: legalCase }: CaseCardProps) {
  return (
    <Card className="p-5 hover-elevate transition-all" data-testid={`card-case-${legalCase.id}`}>
      <h3 className="text-lg font-semibold text-primary mb-3" data-testid="text-case-title">
        {legalCase.caseTitle}
      </h3>
      
      <div className="flex flex-wrap gap-4 mb-3 text-sm text-muted-foreground">
        <div className="flex items-center" data-testid="text-court-type">
          <Building2 className="h-4 w-4 mr-1" />
          {legalCase.courtType}
        </div>
        <div className="flex items-center" data-testid="text-case-date">
          <Calendar className="h-4 w-4 mr-1" />
          {new Date(legalCase.caseDate).toLocaleDateString()}
        </div>
        <div className="flex items-center" data-testid="text-jurisdiction">
          <Gavel className="h-4 w-4 mr-1" />
          {legalCase.jurisdiction}
        </div>
        <div className="flex items-center" data-testid="text-language">
          <Languages className="h-4 w-4 mr-1" />
          {legalCase.language}
        </div>
      </div>
      
      <p className="text-sm mb-3 line-clamp-2" data-testid="text-case-description">
        {legalCase.english}
      </p>
      
      <div className="mb-3">
        <p className="text-sm font-semibold text-primary mb-2">Applicable Laws:</p>
        <div className="flex flex-wrap gap-2">
          {legalCase.applicableLaws.map((law, idx) => (
            <Badge key={idx} variant="outline" data-testid={`badge-law-${idx}`}>
              {law}
            </Badge>
          ))}
        </div>
      </div>
      
      <div className="flex gap-2 text-xs text-muted-foreground">
        <Badge variant="secondary" data-testid="badge-batch">
          Batch: {legalCase.batch}
        </Badge>
        <Badge variant="secondary" data-testid="badge-doc-id">
          Doc ID: {legalCase.docId}
        </Badge>
      </div>
    </Card>
  );
}
