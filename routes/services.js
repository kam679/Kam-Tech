import express from 'express';
import Service from '../models/Service.js';
import { ErrorResponse } from '../middleware/errorHandler.js';

const router = express.Router();

// @route   GET /api/services
// @desc    Get all services with filtering and pagination
// @access  Public
router.get('/', async (req, res, next) => {
    try {
        const { category, search, page = 1, limit = 10, sort = '-createdAt' } = req.query;

        // Build query
        const query = {};

        if (category && category !== 'All') {
            query.category = category;
        }

        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
                { company: { $regex: search, $options: 'i' } }
            ];
        }

        // Execute query with pagination
        const services = await Service.find(query)
            .sort(sort)
            .limit(limit * 1)
            .skip((page - 1) * limit);

        const count = await Service.countDocuments(query);

        res.json({
            success: true,
            count,
            totalPages: Math.ceil(count / limit),
            currentPage: page,
            services
        });
    } catch (error) {
        next(error);
    }
});

// @route   GET /api/services/:id
// @desc    Get single service
// @access  Public
router.get('/:id', async (req, res, next) => {
    try {
        const service = await Service.findById(req.params.id).populate({
            path: 'reviews',
            populate: {
                path: 'user',
                select: 'name profileImage'
            }
        });

        if (!service) {
            return next(new ErrorResponse('Service not found', 404));
        }

        res.json({
            success: true,
            service
        });
    } catch (error) {
        next(error);
    }
});

// @route   GET /api/services/category/:category
// @desc    Get services by category
// @access  Public
router.get('/category/:category', async (req, res, next) => {
    try {
        const services = await Service.find({ category: req.params.category });

        res.json({
            success: true,
            count: services.length,
            services
        });
    } catch (error) {
        next(error);
    }
});

export default router;
