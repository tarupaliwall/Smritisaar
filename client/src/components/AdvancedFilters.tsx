import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";

interface AdvancedFiltersProps {
  filters: {
    courtType: string;
    jurisdiction: string;
    caseType: string;
    language: string;
    dateFrom: string;
    dateTo: string;
  };
  onFilterChange: (filters: any) => void;
}

export function AdvancedFilters({ filters, onFilterChange }: AdvancedFiltersProps) {
  const updateFilter = (key: string, value: string) => {
    onFilterChange({ ...filters, [key]: value });
  };

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-primary mb-4" data-testid="text-filters-title">
        Advanced Filters
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <Label htmlFor="courtType" className="text-sm font-semibold text-primary mb-2 block">
            Court Type
          </Label>
          <Select value={filters.courtType} onValueChange={(v) => updateFilter('courtType', v)}>
            <SelectTrigger id="courtType" data-testid="select-court-type">
              <SelectValue placeholder="All Courts" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Courts</SelectItem>
              <SelectItem value="Supreme Court">Supreme Court</SelectItem>
              <SelectItem value="High Court">High Court</SelectItem>
              <SelectItem value="District Court">District Court</SelectItem>
              <SelectItem value="Tribunal">Tribunal</SelectItem>
              <SelectItem value="Family Court">Family Court</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="jurisdiction" className="text-sm font-semibold text-primary mb-2 block">
            Jurisdiction
          </Label>
          <Select value={filters.jurisdiction} onValueChange={(v) => updateFilter('jurisdiction', v)}>
            <SelectTrigger id="jurisdiction" data-testid="select-jurisdiction">
              <SelectValue placeholder="All Jurisdictions" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Jurisdictions</SelectItem>
              <SelectItem value="Constitutional">Constitutional</SelectItem>
              <SelectItem value="Criminal">Criminal</SelectItem>
              <SelectItem value="Civil">Civil</SelectItem>
              <SelectItem value="Commercial">Commercial</SelectItem>
              <SelectItem value="Tax">Tax</SelectItem>
              <SelectItem value="Environmental">Environmental</SelectItem>
              <SelectItem value="Family">Family</SelectItem>
              <SelectItem value="Service">Service</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="caseType" className="text-sm font-semibold text-primary mb-2 block">
            Case Type
          </Label>
          <Select value={filters.caseType} onValueChange={(v) => updateFilter('caseType', v)}>
            <SelectTrigger id="caseType" data-testid="select-case-type">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="Civil">Civil</SelectItem>
              <SelectItem value="Criminal">Criminal</SelectItem>
              <SelectItem value="PIL">PIL</SelectItem>
              <SelectItem value="Service Matter">Service Matter</SelectItem>
              <SelectItem value="Tax Matter">Tax Matter</SelectItem>
              <SelectItem value="Environmental">Environmental</SelectItem>
              <SelectItem value="Matrimonial">Matrimonial</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="language" className="text-sm font-semibold text-primary mb-2 block">
            Language
          </Label>
          <Select value={filters.language} onValueChange={(v) => updateFilter('language', v)}>
            <SelectTrigger id="language" data-testid="select-language">
              <SelectValue placeholder="All Languages" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Languages</SelectItem>
              <SelectItem value="English">English</SelectItem>
              <SelectItem value="Tamil">Tamil</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="dateFrom" className="text-sm font-semibold text-primary mb-2 block">
            Date From
          </Label>
          <Input
            id="dateFrom"
            type="date"
            value={filters.dateFrom}
            onChange={(e) => updateFilter('dateFrom', e.target.value)}
            data-testid="input-date-from"
          />
        </div>

        <div>
          <Label htmlFor="dateTo" className="text-sm font-semibold text-primary mb-2 block">
            Date To
          </Label>
          <Input
            id="dateTo"
            type="date"
            value={filters.dateTo}
            onChange={(e) => updateFilter('dateTo', e.target.value)}
            data-testid="input-date-to"
          />
        </div>
      </div>
    </Card>
  );
}
