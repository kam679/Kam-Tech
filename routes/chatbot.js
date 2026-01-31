import express from 'express';
import { generateChatbotResponse, SUGGESTED_QUESTIONS } from '../config/chatbot.js';
import { ErrorResponse } from '../middleware/errorHandler.js';

const router = express.Router();

// Store conversation history in memory (in production, use Redis or database)
const conversationHistories = new Map();

// @route   POST /api/chatbot/query
// @desc    Send query to AI chatbot
// @access  Public
router.post('/query', async (req, res, next) => {
    try {
        const { message, sessionId } = req.body;

        if (!message) {
            return next(new ErrorResponse('Message is required', 400));
        }

        // Get or create conversation history
        const history = conversationHistories.get(sessionId) || [];

        // Generate response
        const response = await generateChatbotResponse(message, history);

        // Update conversation history
        history.push(
            { role: 'user', content: message },
            { role: 'assistant', content: response }
        );

        // Keep only last 10 messages to avoid token limits
        if (history.length > 10) {
            history.splice(0, history.length - 10);
        }

        conversationHistories.set(sessionId, history);

        // Clean up old sessions (older than 1 hour)
        setTimeout(() => {
            conversationHistories.delete(sessionId);
        }, 3600000);

        res.json({
            success: true,
            response,
            sessionId
        });
    } catch (error) {
        console.error('Chatbot error:', error);
        res.status(500).json({
            success: false,
            message: 'Sorry, I encountered an error. Please try again or contact support.',
            fallback: true
        });
    }
});

// @route   GET /api/chatbot/suggestions
// @desc    Get suggested questions
// @access  Public
router.get('/suggestions', (req, res) => {
    res.json({
        success: true,
        suggestions: SUGGESTED_QUESTIONS
    });
});

// @route   DELETE /api/chatbot/session/:sessionId
// @desc    Clear conversation history
// @access  Public
router.delete('/session/:sessionId', (req, res) => {
    conversationHistories.delete(req.params.sessionId);

    res.json({
        success: true,
        message: 'Conversation history cleared'
    });
});

export default router;
