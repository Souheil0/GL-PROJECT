/**
 * Create Admin User Script
 * 
 * Creates an admin user with email: s_namous@estin.dz
 * Run with: npx tsx scripts/create-admin.ts
 */

import mongoose from 'mongoose';
import { config } from 'dotenv';
import { resolve } from 'path';
import bcrypt from 'bcryptjs';

// Load environment variables
config({ path: resolve(__dirname, '../.env.local') });

// Import models
import { User } from '../src/models/User';

async function createAdmin() {
    try {
        // Connect to database
        const dbUrl = process.env.DATABASE_URL;
        if (!dbUrl) {
            throw new Error('DATABASE_URL not found in environment variables');
        }

        console.log('Connecting to MongoDB...');
        await mongoose.connect(dbUrl);
        console.log('✓ Connected to MongoDB');

        // Check if admin already exists
        const existingAdmin = await User.findOne({ email: 's_namous@estin.dz' });
        if (existingAdmin) {
            console.log('⚠ Admin user already exists');
            await mongoose.connection.close();
            return;
        }

        // Hash password
        const hashedPassword = await bcrypt.hash('Souheil123', 10);

        // Create admin user
        const admin = await User.create({
            email: 's_namous@estin.dz',
            password: hashedPassword,
            role: 'ADMIN',
        });

        console.log('✓ Admin user created successfully');
        console.log('  Email: s_namous@estin.dz');
        console.log('  Password: Souheil123');
        console.log('  Role: ADMIN');

        await mongoose.connection.close();
        console.log('✓ Database connection closed');
    } catch (error) {
        console.error('Error creating admin:', error);
        process.exit(1);
    }
}

createAdmin();
