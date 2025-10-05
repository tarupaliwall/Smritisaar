import { useState } from "react";
import { AdvancedFilters } from "../AdvancedFilters";

export default function AdvancedFiltersExample() {
  const [filters, setFilters] = useState({
    courtType: "all",
    jurisdiction: "all",
    caseType: "all",
    language: "all",
    dateFrom: "",
    dateTo: ""
  });

  return (
    <div className="p-4">
      <AdvancedFilters filters={filters} onFilterChange={setFilters} />
    </div>
  );
}
