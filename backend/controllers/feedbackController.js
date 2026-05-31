const Feedback = require('../models/Feedback');

exports.createFeedback = async (req, res, next) => {
  try {
    const { title, message, description } = req.body;
    const msg = message || description;
    if (!title || !msg) return res.status(400).json({ message: 'Please add title and message' });
    const feedback = await Feedback.create({ title, message: msg, user: req.user._id });
    res.status(201).json(feedback);
  } catch (err) {
    next(err);
  }
};

exports.getFeedbacks = async (req, res, next) => {
  try {
    const feedbacks = await Feedback.find().populate('user', 'name email');
    res.json(feedbacks);
  } catch (err) {
    next(err);
  }
};

exports.getFeedbackById = async (req, res, next) => {
  try {
    const fb = await Feedback.findById(req.params.id).populate('user', 'name email');
    if (!fb) return res.status(404).json({ message: 'Feedback not found' });
    res.json(fb);
  } catch (err) {
    next(err);
  }
};

exports.updateFeedback = async (req, res, next) => {
  try {
    const fb = await Feedback.findById(req.params.id);
    if (!fb) return res.status(404).json({ message: 'Feedback not found' });
    if (fb.user.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Forbidden' });

    fb.title = req.body.title || fb.title;
    fb.message = req.body.message || req.body.description || fb.message;
    const updated = await fb.save();
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

exports.deleteFeedback = async (req, res, next) => {
  try {
    const fb = await Feedback.findById(req.params.id);
    if (!fb) return res.status(404).json({ message: 'Feedback not found' });
    if (fb.user.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Forbidden' });
    await fb.remove();
    res.json({ message: 'Feedback removed' });
  } catch (err) {
    next(err);
  }
};
