import { useState } from "react";
import { Header } from "@/components/Header";
import { SearchSection } from "@/components/SearchSection";
import { AdvancedFilters } from "@/components/AdvancedFilters";
import { MLPipeline } from "@/components/MLPipeline";
import { ResultsSection } from "@/components/ResultsSection";
import { useQuery } from "@tanstack/react-query";
import type { LegalCase } from "@shared/schema";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [pipelineStep, setPipelineStep] = useState(0);
  const [filters, setFilters] = useState({
    courtType: "all",
    jurisdiction: "all",
    caseType: "all",
    language: "all",
    dateFrom: "",
    dateTo: ""
  });

  const { data: cases = [], isLoading } = useQuery<LegalCase[]>({
    queryKey: ['/api/search', searchQuery, filters],
    queryFn: async () => {
      const params = new URLSearchParams({
        query: searchQuery,
        ...(filters.courtType !== 'all' && { courtType: filters.courtType }),
        ...(filters.jurisdiction !== 'all' && { jurisdiction: filters.jurisdiction }),
        ...(filters.caseType !== 'all' && { caseType: filters.caseType }),
        ...(filters.language !== 'all' && { language: filters.language }),
        ...(filters.dateFrom && { dateFrom: filters.dateFrom }),
        ...(filters.dateTo && { dateTo: filters.dateTo }),
      });
      const response = await fetch(`/api/search?${params}`);
      if (!response.ok) throw new Error('Search failed');
      return response.json();
    },
    enabled: searchQuery.length > 0,
  });

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setPipelineStep(0);
    
    setTimeout(() => setPipelineStep(1), 200);
    setTimeout(() => setPipelineStep(2), 400);
    setTimeout(() => setPipelineStep(3), 600);
    setTimeout(() => setPipelineStep(4), 800);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="space-y-6">
          <SearchSection onSearch={handleSearch} />
          
          <AdvancedFilters filters={filters} onFilterChange={setFilters} />
          
          {searchQuery && (
            <>
              <MLPipeline activeStep={pipelineStep} />
              <ResultsSection cases={cases} isLoading={isLoading} />
            </>
          )}
        </div>
      </main>
    </div>
  );
}
