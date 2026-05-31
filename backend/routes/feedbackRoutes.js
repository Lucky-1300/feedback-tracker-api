const express = require('express');
const router = express.Router();
const {
  createFeedback,
  getFeedbacks,
  getFeedbackById,
  updateFeedback,
  deleteFeedback,
} = require('../controllers/feedbackController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(getFeedbacks).post(protect, createFeedback);
router.route('/:id').get(getFeedbackById).put(protect, updateFeedback).delete(protect, deleteFeedback);

module.exports = router;
