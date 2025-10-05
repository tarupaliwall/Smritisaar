import { type LegalCase, type InsertLegalCase } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllCases(): Promise<LegalCase[]>;
  searchCases(query: string, filters?: {
    courtType?: string;
    jurisdiction?: string;
    caseType?: string;
    language?: string;
    dateFrom?: string;
    dateTo?: string;
  }): Promise<LegalCase[]>;
  getCaseById(id: string): Promise<LegalCase | undefined>;
  createCase(caseData: InsertLegalCase): Promise<LegalCase>;
}

export class MemStorage implements IStorage {
  private cases: Map<string, LegalCase>;

  constructor() {
    this.cases = new Map();
    this.initializeSampleData();
  }

  private initializeSampleData() {
    const sampleCases: InsertLegalCase[] = [
      {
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
      },
      {
        english: "The plaintiff sought damages for breach of contract in a commercial dispute involving supply of goods.",
        tamil: "வணிக தகராறில் பொருட்கள் வழங்குதல் தொடர்பான ஒப்பந்தத்தை மீறியதற்காக வாதி இழப்பீடு கோரினார்.",
        batch: "Batch_01",
        sentenceNumber: 2,
        docId: "DC_2019_123",
        caseTitle: "ABC Traders v. XYZ Suppliers",
        courtType: "District Court",
        jurisdiction: "Commercial",
        caseType: "Civil",
        applicableLaws: ["Indian Contract Act 1872 Section 73", "Sale of Goods Act 1930"],
        caseDate: "2019-11-20",
        language: "English"
      },
      {
        english: "The respondent challenged the termination order on grounds of violation of principles of natural justice.",
        tamil: "இயற்கை நீதி கோட்பாடுகளை மீறியதாக கூறி பிரதிவாதி பணி நீக்க உத்தரவை சவால் செய்தார்.",
        batch: "Batch_03",
        sentenceNumber: 1,
        docId: "CAT_2021_089",
        caseTitle: "Rajesh Sharma v. Central Government",
        courtType: "Tribunal",
        jurisdiction: "Service",
        caseType: "Service Matter",
        applicableLaws: ["Article 311", "Central Civil Services Rules"],
        caseDate: "2021-07-08",
        language: "English"
      },
      {
        english: "The petitioner sought anticipatory bail in a case registered under the Prevention of Corruption Act.",
        tamil: "ஊழல் தடுப்புச் சட்டத்தின் கீழ் பதிவு செய்யப்பட்ட வழக்கில் மனுதாரர் முன்கூட்டியே ஜாமீன் கோரினார்.",
        batch: "Batch_02",
        sentenceNumber: 3,
        docId: "SC_2022_156",
        caseTitle: "Vijay Malhotra v. CBI",
        courtType: "Supreme Court",
        jurisdiction: "Criminal",
        caseType: "Criminal",
        applicableLaws: ["Section 438 CrPC", "Prevention of Corruption Act 1988"],
        caseDate: "2022-01-25",
        language: "English"
      },
      {
        english: "The appellant challenged the assessment order passed by the Income Tax Department.",
        tamil: "வருமான வரித் துறையால் நிறைவேற்றப்பட்ட மதிப்பீட்டு உத்தரவை மேல்முறையீட்டாளர் சவால் செய்தார்.",
        batch: "Batch_01",
        sentenceNumber: 4,
        docId: "ITAT_2020_234",
        caseTitle: "Ramco Industries v. Income Tax Officer",
        courtType: "Tribunal",
        jurisdiction: "Tax",
        caseType: "Tax Matter",
        applicableLaws: ["Income Tax Act 1961 Section 143", "Section 147"],
        caseDate: "2020-05-12",
        language: "English"
      },
      {
        english: "The petitioner filed a Public Interest Litigation seeking implementation of Right to Education Act.",
        tamil: "கல்வி உரிமைச் சட்டத்தை செயல்படுத்த வேண்டும் என்று கோரி மனுதாரர் பொது நல வழக்கு தாக்கல் செய்தார்.",
        batch: "Batch_03",
        sentenceNumber: 2,
        docId: "HC_2019_067",
        caseTitle: "Citizens for Education v. State of Tamil Nadu",
        courtType: "High Court",
        jurisdiction: "Constitutional",
        caseType: "PIL",
        applicableLaws: ["Right to Education Act 2009", "Article 21A"],
        caseDate: "2019-08-30",
        language: "English"
      },
      {
        english: "The accused was charged with causing death by negligence under Section 304A of the Indian Penal Code.",
        tamil: "குற்றம் சாட்டப்பட்டவர் இந்திய தண்டனைச் சட்டத்தின் பிரிவு 304A இன் கீழ் அலட்சியத்தால் மரணத்தை ஏற்படுத்தியதாக குற்றம் சாட்டப்பட்டார்.",
        batch: "Batch_02",
        sentenceNumber: 2,
        docId: "SC_2021_089",
        caseTitle: "State v. Dr. Anil Deshmukh",
        courtType: "Supreme Court",
        jurisdiction: "Criminal",
        caseType: "Criminal",
        applicableLaws: ["Section 304A IPC", "Section 338 IPC"],
        caseDate: "2021-04-18",
        language: "English"
      },
      {
        english: "The petitioner challenged the environmental clearance granted to a mining project.",
        tamil: "சுரங்கத் திட்டத்திற்கு வழங்கப்பட்ட சுற்றுச்சூழல் அனுமதியை மனுதாரர் சவால் செய்தார்.",
        batch: "Batch_01",
        sentenceNumber: 5,
        docId: "NGT_2020_145",
        caseTitle: "Green Earth Foundation v. Ministry of Environment",
        courtType: "Tribunal",
        jurisdiction: "Environmental",
        caseType: "Environmental",
        applicableLaws: ["Environment Protection Act 1986", "Forest Conservation Act 1980"],
        caseDate: "2020-09-22",
        language: "English"
      },
      {
        english: "The respondent sought divorce on grounds of cruelty and desertion under Section 13 of Hindu Marriage Act.",
        tamil: "இந்து திருமணச் சட்டத்தின் பிரிவு 13 இன் கீழ் கொடுமை மற்றும் கைவிடுதல் காரணமாக பிரதிவாதி விவாகரத்து கோரினார்.",
        batch: "Batch_03",
        sentenceNumber: 3,
        docId: "FC_2018_078",
        caseTitle: "Priya Sharma v. Amit Sharma",
        courtType: "Family Court",
        jurisdiction: "Family",
        caseType: "Matrimonial",
        applicableLaws: ["Hindu Marriage Act 1955 Section 13", "Section 13-B"],
        caseDate: "2018-12-05",
        language: "English"
      }
    ];

    sampleCases.forEach(caseData => {
      const id = randomUUID();
      const legalCase: LegalCase = { ...caseData, id };
      this.cases.set(id, legalCase);
    });
  }

  async getAllCases(): Promise<LegalCase[]> {
    return Array.from(this.cases.values());
  }

  async searchCases(query: string, filters?: {
    courtType?: string;
    jurisdiction?: string;
    caseType?: string;
    language?: string;
    dateFrom?: string;
    dateTo?: string;
  }): Promise<LegalCase[]> {
    const allCases = Array.from(this.cases.values());
    const queryLower = query.toLowerCase();

    return allCases.filter(c => {
      const matchesQuery = 
        c.english.toLowerCase().includes(queryLower) ||
        c.tamil.toLowerCase().includes(queryLower) ||
        c.caseTitle.toLowerCase().includes(queryLower) ||
        c.applicableLaws.some(law => law.toLowerCase().includes(queryLower));

      const matchesCourtType = !filters?.courtType || filters.courtType === "all" || c.courtType === filters.courtType;
      const matchesJurisdiction = !filters?.jurisdiction || filters.jurisdiction === "all" || c.jurisdiction === filters.jurisdiction;
      const matchesCaseType = !filters?.caseType || filters.caseType === "all" || c.caseType === filters.caseType;
      const matchesLanguage = !filters?.language || filters.language === "all" || c.language === filters.language;

      const matchesDate = (!filters?.dateFrom || c.caseDate >= filters.dateFrom) &&
                          (!filters?.dateTo || c.caseDate <= filters.dateTo);

      return matchesQuery && matchesCourtType && matchesJurisdiction && 
             matchesCaseType && matchesLanguage && matchesDate;
    });
  }

  async getCaseById(id: string): Promise<LegalCase | undefined> {
    return this.cases.get(id);
  }

  async createCase(insertCase: InsertLegalCase): Promise<LegalCase> {
    const id = randomUUID();
    const legalCase: LegalCase = { ...insertCase, id };
    this.cases.set(id, legalCase);
    return legalCase;
  }
}

export const storage = new MemStorage();
