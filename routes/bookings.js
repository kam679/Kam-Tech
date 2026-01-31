import express from 'express';
import { body } from 'express-validator';
import Booking from '../models/Booking.js';
import Service from '../models/Service.js';
import { protect } from '../middleware/auth.js';
import { ErrorResponse } from '../middleware/errorHandler.js';

const router = express.Router();

// @route   POST /api/bookings
// @desc    Create a new booking
// @access  Private
router.post('/', protect, [
    body('service').notEmpty().withMessage('Service is required'),
    body('bookingDate').isISO8601().withMessage('Valid booking date is required'),
    body('bookingTime').notEmpty().withMessage('Booking time is required')
], async (req, res, next) => {
    try {
        const { service, bookingDate, bookingTime, notes, address } = req.body;

        // Check if service exists
        const serviceExists = await Service.findById(service);
        if (!serviceExists) {
            return next(new ErrorResponse('Service not found', 404));
        }

        // Create booking
        const booking = await Booking.create({
            user: req.user.id,
            service,
            bookingDate,
            bookingTime,
            totalPrice: serviceExists.price,
            notes,
            address
        });

        res.status(201).json({
            success: true,
            booking
        });
    } catch (error) {
        next(error);
    }
});

// @route   GET /api/bookings/user/:userId
// @desc    Get user bookings
// @access  Private
router.get('/user/:userId', protect, async (req, res, next) => {
    try {
        // Make sure user can only access their own bookings
        if (req.params.userId !== req.user.id && req.user.role !== 'admin') {
            return next(new ErrorResponse('Not authorized to access these bookings', 403));
        }

        const bookings = await Booking.find({ user: req.params.userId })
            .sort('-createdAt');

        res.json({
            success: true,
            count: bookings.length,
            bookings
        });
    } catch (error) {
        next(error);
    }
});

// @route   GET /api/bookings/:id
// @desc    Get single booking
// @access  Private
router.get('/:id', protect, async (req, res, next) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return next(new ErrorResponse('Booking not found', 404));
        }

        // Make sure user owns booking or is admin
        if (booking.user.toString() !== req.user.id && req.user.role !== 'admin') {
            return next(new ErrorResponse('Not authorized to access this booking', 403));
        }

        res.json({
            success: true,
            booking
        });
    } catch (error) {
        next(error);
    }
});

// @route   PATCH /api/bookings/:id
// @desc    Update booking status
// @access  Private
router.patch('/:id', protect, async (req, res, next) => {
    try {
        let booking = await Booking.findById(req.params.id);

        if (!booking) {
            return next(new ErrorResponse('Booking not found', 404));
        }

        // Make sure user owns booking or is admin
        if (booking.user.toString() !== req.user.id && req.user.role !== 'admin') {
            return next(new ErrorResponse('Not authorized to update this booking', 403));
        }

        booking = await Booking.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.json({
            success: true,
            booking
        });
    } catch (error) {
        next(error);
    }
});

// @route   DELETE /api/bookings/:id
// @desc    Cancel booking
// @access  Private
router.delete('/:id', protect, async (req, res, next) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return next(new ErrorResponse('Booking not found', 404));
        }

        // Make sure user owns booking
        if (booking.user.toString() !== req.user.id && req.user.role !== 'admin') {
            return next(new ErrorResponse('Not authorized to cancel this booking', 403));
        }

        // Update status to cancelled instead of deleting
        booking.status = 'cancelled';
        await booking.save();

        res.json({
            success: true,
            message: 'Booking cancelled successfully'
        });
    } catch (error) {
        next(error);
    }
});

export default router;
