import { SearchSection } from "../SearchSection";

export default function SearchSectionExample() {
  return (
    <div className="p-4">
      <SearchSection onSearch={(q) => console.log("Search:", q)} />
    </div>
  );
}
