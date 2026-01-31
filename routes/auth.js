import express from 'express';
import { body } from 'express-validator';
import User from '../models/User.js';
import { ErrorResponse } from '../middleware/errorHandler.js';

const router = express.Router();

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('phone').notEmpty().withMessage('Phone number is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
], async (req, res, next) => {
    try {
        const { name, email, phone, password } = req.body;

        // Check if user exists
        const userExists = await User.findOne({ $or: [{ email }, { phone }] });
        if (userExists) {
            return next(new ErrorResponse('User already exists with this email or phone', 400));
        }

        // Create user
        const user = await User.create({
            name,
            email,
            phone,
            password
        });

        // Generate token
        const token = user.getSignedJwtToken();

        res.status(201).json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                profileImage: user.profileImage,
                role: user.role,
                memberSince: user.memberSince
            }
        });
    } catch (error) {
        next(error);
    }
});

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post('/login', [
    body('email').optional().isEmail().withMessage('Please provide a valid email'),
    body('phone').optional().notEmpty(),
    body('password').notEmpty().withMessage('Password is required')
], async (req, res, next) => {
    try {
        const { email, phone, password } = req.body;

        // Validate input
        if (!email && !phone) {
            return next(new ErrorResponse('Please provide email or phone', 400));
        }

        // Find user
        const query = email ? { email } : { phone };
        const user = await User.findOne(query).select('+password');

        if (!user) {
            return next(new ErrorResponse('Invalid credentials', 401));
        }

        // Check password
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return next(new ErrorResponse('Invalid credentials', 401));
        }

        // Generate token
        const token = user.getSignedJwtToken();

        res.json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                profileImage: user.profileImage,
                role: user.role,
                memberSince: user.memberSince
            }
        });
    } catch (error) {
        next(error);
    }
});

// @route   GET /api/auth/me
// @desc    Get current logged in user
// @access  Private
import { protect } from '../middleware/auth.js';

router.get('/me', protect, async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);

        res.json({
            success: true,
            user
        });
    } catch (error) {
        next(error);
    }
});

export default router;
