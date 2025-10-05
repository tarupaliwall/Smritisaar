import { CaseCard } from "../CaseCard";

export default function CaseCardExample() {
  const sampleCase = {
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
  };

  return (
    <div className="p-4">
      <CaseCard case={sampleCase} />
    </div>
  );
}
