import express from 'express';
import Review from '../models/Review.js';
import Service from '../models/Service.js';
import Booking from '../models/Booking.js';
import { protect } from '../middleware/auth.js';
import { ErrorResponse } from '../middleware/errorHandler.js';

const router = express.Router();

// @route   POST /api/reviews
// @desc    Create a review
// @access  Private
router.post('/', protect, async (req, res, next) => {
    try {
        const { service, booking, rating, comment } = req.body;

        // Check if service exists
        const serviceExists = await Service.findById(service);
        if (!serviceExists) {
            return next(new ErrorResponse('Service not found', 404));
        }

        // If booking provided, verify it belongs to user and is completed
        if (booking) {
            const bookingExists = await Booking.findById(booking);
            if (!bookingExists) {
                return next(new ErrorResponse('Booking not found', 404));
            }
            if (bookingExists.user.toString() !== req.user.id) {
                return next(new ErrorResponse('Not authorized', 403));
            }
            if (bookingExists.status !== 'completed') {
                return next(new ErrorResponse('Can only review completed bookings', 400));
            }
        }

        // Create review
        const review = await Review.create({
            user: req.user.id,
            service,
            booking,
            rating,
            comment
        });

        await review.populate('user', 'name profileImage');

        res.status(201).json({
            success: true,
            review
        });
    } catch (error) {
        // Handle duplicate review error
        if (error.code === 11000) {
            return next(new ErrorResponse('You have already reviewed this service', 400));
        }
        next(error);
    }
});

// @route   GET /api/reviews/service/:serviceId
// @desc    Get reviews for a service
// @access  Public
router.get('/service/:serviceId', async (req, res, next) => {
    try {
        const reviews = await Review.find({ service: req.params.serviceId })
            .populate('user', 'name profileImage')
            .sort('-createdAt');

        res.json({
            success: true,
            count: reviews.length,
            reviews
        });
    } catch (error) {
        next(error);
    }
});

export default router;
