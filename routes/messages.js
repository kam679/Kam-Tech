import express from 'express';
import Message from '../models/Message.js';
import { protect } from '../middleware/auth.js';
import { ErrorResponse } from '../middleware/errorHandler.js';

const router = express.Router();

// @route   GET /api/messages/:chatRoomId
// @desc    Get messages for a chat room
// @access  Private
router.get('/:chatRoomId', protect, async (req, res, next) => {
    try {
        const { limit = 50, before } = req.query;

        const query = { chatRoom: req.params.chatRoomId };

        if (before) {
            query.createdAt = { $lt: new Date(before) };
        }

        const messages = await Message.find(query)
            .sort('-createdAt')
            .limit(parseInt(limit))
            .populate('sender', 'name profileImage');

        res.json({
            success: true,
            count: messages.length,
            messages: messages.reverse() // Reverse to show oldest first
        });
    } catch (error) {
        next(error);
    }
});

// @route   POST /api/messages
// @desc    Send a message
// @access  Private
router.post('/', protect, async (req, res, next) => {
    try {
        const { chatRoom, content, senderType = 'user' } = req.body;

        if (!content || !chatRoom) {
            return next(new ErrorResponse('Chat room and content are required', 400));
        }

        const message = await Message.create({
            chatRoom,
            sender: req.user.id,
            senderType,
            content
        });

        await message.populate('sender', 'name profileImage');

        res.status(201).json({
            success: true,
            message
        });
    } catch (error) {
        next(error);
    }
});

// @route   PATCH /api/messages/:id/read
// @desc    Mark message as read
// @access  Private
router.patch('/:id/read', protect, async (req, res, next) => {
    try {
        const message = await Message.findByIdAndUpdate(
            req.params.id,
            { isRead: true },
            { new: true }
        );

        if (!message) {
            return next(new ErrorResponse('Message not found', 404));
        }

        res.json({
            success: true,
            message
        });
    } catch (error) {
        next(error);
    }
});

export default router;
