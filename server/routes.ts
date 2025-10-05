import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { searchQuerySchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/search", async (req, res) => {
    try {
      const query = req.query.query as string || "";
      const filters = {
        courtType: req.query.courtType as string,
        jurisdiction: req.query.jurisdiction as string,
        caseType: req.query.caseType as string,
        language: req.query.language as string,
        dateFrom: req.query.dateFrom as string,
        dateTo: req.query.dateTo as string,
      };

      const cases = await storage.searchCases(query, filters);
      res.json(cases);
    } catch (error) {
      res.status(500).json({ error: "Failed to search cases" });
    }
  });

  app.get("/api/cases", async (req, res) => {
    try {
      const cases = await storage.getAllCases();
      res.json(cases);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch cases" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
