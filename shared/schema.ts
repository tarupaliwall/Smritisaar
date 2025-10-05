import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const legalCases = pgTable("legal_cases", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  english: text("english").notNull(),
  tamil: text("tamil").notNull(),
  batch: text("batch").notNull(),
  sentenceNumber: integer("sentence_number").notNull(),
  docId: text("doc_id").notNull(),
  caseTitle: text("case_title").notNull(),
  courtType: text("court_type").notNull(),
  jurisdiction: text("jurisdiction").notNull(),
  caseType: text("case_type").notNull(),
  applicableLaws: text("applicable_laws").array().notNull(),
  caseDate: text("case_date").notNull(),
  language: text("language").notNull(),
});

export const insertLegalCaseSchema = createInsertSchema(legalCases).omit({
  id: true,
});

export type InsertLegalCase = z.infer<typeof insertLegalCaseSchema>;
export type LegalCase = typeof legalCases.$inferSelect;

export const searchQuerySchema = z.object({
  query: z.string().min(1),
  courtType: z.string().optional(),
  jurisdiction: z.string().optional(),
  caseType: z.string().optional(),
  language: z.string().optional(),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
});
