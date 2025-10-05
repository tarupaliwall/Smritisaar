import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

interface SearchSectionProps {
  onSearch: (query: string) => void;
}

export function SearchSection({ onSearch }: SearchSectionProps) {
  const [query, setQuery] = useState("");

  const exampleQueries = [
    "Section 377 IPC",
    "Breach of contract",
    "Anticipatory bail",
    "Right to Education",
    "Environmental clearance"
  ];

  const handleSearch = () => {
    if (query.trim()) {
      onSearch(query);
    }
  };

  const handleExampleClick = (example: string) => {
    setQuery(example);
    onSearch(example);
  };

  return (
    <Card className="p-6">
      <div className="flex gap-0">
        <Input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          placeholder="Search for legal cases, laws, or case titles..."
          className="flex-1 rounded-r-none border-r-0 text-base h-12"
          data-testid="input-search-query"
        />
        <Button
          onClick={handleSearch}
          className="rounded-l-none h-12 px-6"
          data-testid="button-search"
        >
          <Search className="h-5 w-5 mr-2" />
          Search
        </Button>
      </div>
      
      <div className="flex flex-wrap gap-2 mt-4">
        <span className="text-sm text-muted-foreground mr-2">Examples:</span>
        {exampleQueries.map((example, idx) => (
          <Badge
            key={idx}
            variant="secondary"
            className="cursor-pointer hover-elevate active-elevate-2"
            onClick={() => handleExampleClick(example)}
            data-testid={`badge-example-${idx}`}
          >
            {example}
          </Badge>
        ))}
      </div>
    </Card>
  );
}
