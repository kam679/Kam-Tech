import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Service from '../models/Service.js';
import Booking from '../models/Booking.js';
import Review from '../models/Review.js';
import connectDB from '../config/database.js';

dotenv.config();

// Sample data
const users = [
    {
        name: 'Kamal Taylor',
        email: 'kamal@example.com',
        phone: '+967771234567',
        password: '123456',
        role: 'user'
    },
    {
        name: 'Admin User',
        email: 'admin@kamtech.com',
        phone: '+967779999999',
        password: 'admin123',
        role: 'admin'
    }
];

const services = [
    {
        title: 'Professional PC Repair',
        description: 'Expert computer repair and maintenance services. We diagnose and fix hardware and software issues quickly and efficiently.',
        company: 'Kam Tech Solutions',
        price: 45.00,
        category: 'Tech Support',
        rating: 4.9,
        reviewCount: 128,
        images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCzyN15qLimn8_So8xvNhfPQd3eyCEuFAMvpIZ68UnX2ffKEnnwbCarekpnJk0_jtVvA3sl9QlehINVzahUCVaSGFreEuGcFDlqTLrP3KVEX341MGQPudYHV5RczTDL05UJDgDyGRnJ17AlcsusiQsrSdIsRiIBsAG58XYf1duGCl2NHEOSZeZoGLbq9YfSuSEz5CJcDHEB6vqWsi9A--ga75HUCbBoB7ZIRaDVTwu9L6t987NVilGmuC9SXKzqOMLMd4tUlHPgxaL4'
        ],
        features: [
            'Hardware diagnostics and repair',
            'Software troubleshooting',
            'Virus removal and security',
            'Data recovery services'
        ],
        verified: true
    },
    {
        title: 'Full House Cleaning',
        description: 'Professional deep cleaning service for your entire home. We use eco-friendly products and ensure every corner is spotless.',
        company: 'Sparkle Cleaners',
        price: 80.00,
        category: 'Home Services',
        rating: 4.7,
        reviewCount: 85,
        images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCvWCFopIjAaPZ6Qf_J6MPMHINTHFmp0PfUx6M8g-Oh972_xWbZPrXrqq_N7CRDIeNjpfksGS4Pj7ryxPn4uZsxUVN6HyLdlKZa34xgH01I8EOcW0FSoIO4mmfHnmh9xgjxMZnz8OPzbQD2-FuZ7bRUHqOvJT5sJ5cYlS9e_OQRZpWBnRTVEhK0v1bESn2j2kQL4jZlr0Gxn_MtrxSp4FhtgYmdvNlp0ngKgC8e-8AK7eO-m4Jr9P3FU8lwJ4p5g9KL5IH1KpZrLrIB'
        ],
        features: [
            'Deep cleaning all rooms',
            'Kitchen and bathroom sanitization',
            'Floor polishing',
            'Window cleaning'
        ],
        verified: true
    },
    {
        title: 'Express Oil Change',
        description: 'Quick and professional oil change service. We use premium quality oil and filters to keep your engine running smoothly.',
        company: 'Turbo Auto Care',
        price: 35.00,
        category: 'Automotive',
        rating: 5.0,
        reviewCount: 42,
        images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuAr-EEuW8KyRgdPO3xOE3A9BVj-gQg6WDgA0qN3GKLAMHvDsK9KgBkevDcIbzzeSe9v2yJfaSUng835p8WG1mBrlj84ZWBZq-3t7IRnq0nbcMZsz-oE2-myQ9eik4XdpLCxK4OguweTeP6SneCqsiPng5B-EL_M47uTKgUntNUmF_jxlefaeQ43mS9Qth4IEJAkgeYpzh-oKYtzJ6_X0mU2rfqsUeQRAiwYFu1ByVU-GX_K-sq28TXaYPAcdVLnYAjgj7c8NTvPtvOY'
        ],
        features: [
            'Premium synthetic oil',
            'Oil filter replacement',
            'Fluid level check',
            'Tire pressure check'
        ],
        verified: true
    },
    {
        title: 'Luxury Spa & Massage',
        description: 'Relax and rejuvenate with our premium spa and massage services. Expert therapists provide personalized treatments.',
        company: 'Serenity Wellness',
        price: 90.00,
        category: 'Beauty',
        rating: 4.8,
        reviewCount: 210,
        images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuAy6ySd4Z7wBvpxEgrcqKv73zaIuMH0oHhUcK2qRY88gZRib7hR-f8_pWZr0IDfnM1rwN1Az80vhralbhJmrxZ9lCvcwNIVCDx1OElRcAkVS_Mh6wICMGu7-2OCxUBkCabfFCy-TpzP3ERiEfyOOqNSevoXPBjLeiKzRgPkTJRj1Ytq1PaTeRiPlEFO4VHwa_ScrYd1deHFVgI9lmVBOk3aVWtI5vnhFpXtJTJsREqLa6KC7vHzrFg7m-qC4Z7nTbECf6fCuptUS53B'
        ],
        features: [
            'Swedish massage',
            'Deep tissue therapy',
            'Aromatherapy',
            'Facial treatments'
        ],
        verified: true
    },
    {
        title: 'Premium AC Deep Cleaning',
        description: 'Restore your AC\'s efficiency with our Premium Deep Cleaning service. We use high-pressure water jets and eco-friendly cleaning agents.',
        company: 'Kam Tech Solutions',
        price: 45.00,
        category: 'Home Services',
        rating: 4.8,
        reviewCount: 120,
        images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuBUVs2WjOL4ES7GUrqy72syc9SIgT-XoN66Dir00dKrvx_-8jCMl5hoPmHNoRoUTFtvfrEorYU8TVDj57X3neeGmfC3ldrigymcxThSSQQO3sMDBOJBw3itL7p7tG8NLHqlpBqgx5jl8hDzmqus4a2OJSFbOGFmZiRGdJDEg8hCuj0UXB6MTESSMd5lh6DEKGWiN2fK-I5xjPQQ7UX9WlYvtm_XsVFmnZFttA0PgBUaMzvan21T3EAtbmnhrwHHk1eVdKdrO7oIyvqo'
        ],
        features: [
            'Comprehensive filter & coil cleaning',
            'Drainage system flushing',
            'Gas pressure check included'
        ],
        verified: true
    },
    {
        title: 'Plumbing Repair Service',
        description: 'Professional plumbing services for all your home needs. From leaks to installations, we handle it all.',
        company: 'Fix It Pro',
        price: 55.00,
        category: 'Home Services',
        rating: 4.6,
        reviewCount: 95,
        images: [
            'https://lh3.googleusercontent.com/aida-public/AB6AXuD0aDCUC0dfZHHSC_IuzGFsnqiYPb3uXC49-9iZtiF51pqGG6ZAclNA9aijoBo7CntWO6zUrcLx1JorCArcnsTeKcC4UXZaCU6emS4mDQsCWJAgfBx6QPp1YHkvz_vOgvutC9szoUYcAa_odszffXcxxbKXGE2nzZJm11cfEaLEAnoCfFcIyjLPB3JYrb5c3bEMYlwKq3G6wgihMRKWFn-VSuHlxit-ITNIXMv0XfJnJ3HiSDmEqwrHl7FImjZwD0OnIHLPpW78bfIM'
        ],
        features: [
            'Leak detection and repair',
            'Pipe installation',
            'Drain cleaning',
            'Emergency service available'
        ],
        verified: true
    }
];

// Seed database
const seedDatabase = async () => {
    try {
        // Connect to database
        await connectDB();

        // Clear existing data
        console.log('🗑️  Clearing existing data...');
        await User.deleteMany();
        await Service.deleteMany();
        await Booking.deleteMany();
        await Review.deleteMany();

        // Create users
        console.log('👥 Creating users...');
        const createdUsers = await User.create(users);
        console.log(`✅ Created ${createdUsers.length} users`);

        // Create services
        console.log('🛠️  Creating services...');
        const createdServices = await Service.create(services);
        console.log(`✅ Created ${createdServices.length} services`);

        // Create sample bookings
        console.log('📅 Creating sample bookings...');
        const sampleBookings = [
            {
                user: createdUsers[0]._id,
                service: createdServices[0]._id,
                bookingDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
                bookingTime: '10:00 AM',
                totalPrice: createdServices[0].price,
                status: 'confirmed',
                paymentStatus: 'paid',
                paymentMethod: 'card'
            },
            {
                user: createdUsers[0]._id,
                service: createdServices[4]._id,
                bookingDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
                bookingTime: '2:00 PM',
                totalPrice: createdServices[4].price,
                status: 'pending',
                paymentStatus: 'pending',
                paymentMethod: 'card'
            }
        ];

        const createdBookings = await Booking.create(sampleBookings);
        console.log(`✅ Created ${createdBookings.length} bookings`);

        // Create sample reviews
        console.log('⭐ Creating sample reviews...');
        const sampleReviews = [
            {
                user: createdUsers[0]._id,
                service: createdServices[0]._id,
                rating: 5,
                comment: 'Great service, very punctual! The technician explained everything clearly and left no mess behind.'
            }
        ];

        const createdReviews = await Review.create(sampleReviews);
        console.log(`✅ Created ${createdReviews.length} reviews`);

        console.log('\n✨ Database seeded successfully!\n');
        console.log('Sample credentials:');
        console.log('User: kamal@example.com / 123456');
        console.log('Admin: admin@kamtech.com / admin123\n');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
