import { ResultsSection } from "../ResultsSection";

export default function ResultsSectionExample() {
  const sampleCases = [
    {
      id: "1",
      english: "The petitioner filed a writ petition challenging the constitutional validity of Section 377 of the Indian Penal Code.",
      tamil: "மனுதாரர் இந்திய தண்டனைச் சட்டத்தின் பிரிவு 377 இன் அரசியலமைப்பு செல்லுபடியாகும் தன்மையை சவால் செய்து ஒரு ரிட் மனுவை தாக்கல் செய்தார்.",
      batch: "Batch_01",
      sentenceNumber: 1,
      docId: "SC_2018_001",
      caseTitle: "Navtej Singh Johar v. Union of India",
      courtType: "Supreme Court",
      jurisdiction: "Constitutional",
      caseType: "Civil",
      applicableLaws: ["Article 14", "Article 15", "Article 21", "Section 377 IPC"],
      caseDate: "2018-09-06",
      language: "English"
    },
    {
      id: "2",
      english: "The accused was charged with committing theft under Section 379 of the Indian Penal Code.",
      tamil: "குற்றம் சாட்டப்பட்டவர் இந்திய தண்டனைச் சட்டத்தின் பிரிவு 379 இன் கீழ் திருட்டு குற்றம் செய்ததாக குற்றம் சாட்டப்பட்டார்.",
      batch: "Batch_02",
      sentenceNumber: 1,
      docId: "HC_2020_045",
      caseTitle: "State of Maharashtra v. Ramesh Kumar",
      courtType: "High Court",
      jurisdiction: "Criminal",
      caseType: "Criminal",
      applicableLaws: ["Section 379 IPC", "Section 411 IPC"],
      caseDate: "2020-03-15",
      language: "English"
    }
  ];

  return (
    <div className="p-4">
      <ResultsSection cases={sampleCases} />
    </div>
  );
}
