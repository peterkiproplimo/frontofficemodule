import express from "express";

import {
  generatePortfolioSummaryNew,
  generatePortfolioPDF
} from "../controllers/portfolioSummaryController.js";

const router = express.Router();

// Portfolio summary routes
router.get('/:studentId', generatePortfolioSummaryNew);
// Also allow POST with JSON body (e.g., to send accessToken)
router.post('/:studentId', generatePortfolioSummaryNew);
router.post('/:studentId/pdf', generatePortfolioPDF);

export default router;
