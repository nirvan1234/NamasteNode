const mongoose = require('mongoose');
const User = require('./models/user');
const connectDB = require('./config/database');
const bcrypt = require('bcryptjs');

require('dotenv').config(); // Load environment variables

// Connect to the database
connectDB();

const seedUsers = async () => {
    try {
        await User.deleteMany({}); // Clear existing users

        const users = [
            {
                name: "John Doe",
                email: "john.doe@example.com",
                password: "password123", // Will be hashed
                image: "https://example.com/john.jpg"
            },
            {
                name: "Jane Smith",
                email: "jane.smith@example.com",
                password: "securepass",
                image: "https://example.com/jane.jpg"
            },
            {
                name: "Peter Jones",
                email: "peter.jones@example.com",
                password: "mysecret",
            }
        ];

        for (let user of users) {
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(user.password, salt);
            await User.create(user);
        }

        console.log("Sample users inserted!");
        mongoose.connection.close();
    } catch (error) {
        console.error("Error seeding data:", error);
        mongoose.connection.close();
    }
};

seedUsers();
