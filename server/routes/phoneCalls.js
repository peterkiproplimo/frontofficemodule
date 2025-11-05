import express from "express";

import {
  createPhoneCall,
  getPhoneCalls,
  getPhoneCallById,
  updatePhoneCall,
  deletePhoneCall,
  completeFollowUp,
  getPhoneCallStats,
  getPendingFollowUps,
  getPhoneCallReport
} from "../controllers/phoneCallController.js";

const router = express.Router();

// Basic phone call operations
router.post('/', createPhoneCall);
router.get('/', getPhoneCalls);
router.get('/:id', getPhoneCallById);
router.put('/:id', updatePhoneCall);
router.delete('/:id', deletePhoneCall);

// Follow-up operations
router.patch('/:id/follow-up', completeFollowUp);
router.get('/follow-ups/pending', getPendingFollowUps);

// Statistics and reports
router.get('/stats/overview', getPhoneCallStats);
router.get('/reports', getPhoneCallReport);

export default router;
