import express from 'express';
import Stripe from 'stripe';
import Payment from '../models/Payment.js';
import Booking from '../models/Booking.js';
import { protect } from '../middleware/auth.js';
import { ErrorResponse } from '../middleware/errorHandler.js';

const router = express.Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// @route   POST /api/payments/create-intent
// @desc    Create Stripe payment intent
// @access  Private
router.post('/create-intent', protect, async (req, res, next) => {
    try {
        const { bookingId, amount } = req.body;

        // Verify booking exists and belongs to user
        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return next(new ErrorResponse('Booking not found', 404));
        }

        if (booking.user.toString() !== req.user.id) {
            return next(new ErrorResponse('Not authorized', 403));
        }

        // Create payment intent
        const paymentIntent = await stripe.paymentIntents.create({
            amount: Math.round(amount * 100), // Convert to cents
            currency: 'usd',
            metadata: {
                bookingId: bookingId,
                userId: req.user.id
            }
        });

        // Create payment record
        const payment = await Payment.create({
            booking: bookingId,
            user: req.user.id,
            amount,
            method: 'card',
            stripePaymentIntentId: paymentIntent.id,
            status: 'pending'
        });

        res.json({
            success: true,
            clientSecret: paymentIntent.client_secret,
            paymentId: payment._id
        });
    } catch (error) {
        next(error);
    }
});

// @route   POST /api/payments/confirm
// @desc    Confirm payment and update booking
// @access  Private
router.post('/confirm', protect, async (req, res, next) => {
    try {
        const { paymentIntentId, bookingId } = req.body;

        // Retrieve payment intent from Stripe
        const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

        if (paymentIntent.status === 'succeeded') {
            // Update payment record
            const payment = await Payment.findOneAndUpdate(
                { stripePaymentIntentId: paymentIntentId },
                {
                    status: 'succeeded',
                    transactionId: paymentIntent.id,
                    cardDetails: {
                        last4: paymentIntent.charges.data[0]?.payment_method_details?.card?.last4,
                        brand: paymentIntent.charges.data[0]?.payment_method_details?.card?.brand,
                    }
                },
                { new: true }
            );

            // Update booking
            await Booking.findByIdAndUpdate(bookingId, {
                paymentStatus: 'paid',
                status: 'confirmed'
            });

            res.json({
                success: true,
                message: 'Payment confirmed successfully',
                payment
            });
        } else {
            // Update payment as failed
            await Payment.findOneAndUpdate(
                { stripePaymentIntentId: paymentIntentId },
                {
                    status: 'failed',
                    failureReason: paymentIntent.last_payment_error?.message || 'Payment failed'
                }
            );

            return next(new ErrorResponse('Payment failed', 400));
        }
    } catch (error) {
        next(error);
    }
});

// @route   GET /api/payments/:bookingId
// @desc    Get payment details for a booking
// @access  Private
router.get('/:bookingId', protect, async (req, res, next) => {
    try {
        const payment = await Payment.findOne({ booking: req.params.bookingId });

        if (!payment) {
            return next(new ErrorResponse('Payment not found', 404));
        }

        // Verify user owns the payment
        if (payment.user.toString() !== req.user.id && req.user.role !== 'admin') {
            return next(new ErrorResponse('Not authorized', 403));
        }

        res.json({
            success: true,
            payment
        });
    } catch (error) {
        next(error);
    }
});

export default router;
