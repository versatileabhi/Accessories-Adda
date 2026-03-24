import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import products1 from '../src/data/productsPart1.js';
import products2 from '../src/data/productsPart2.js';
import products3 from '../src/data/productsPart3.js';
import products4 from '../src/data/productsPart4.js';
import Product from './models/Product.js';
import User from './models/User.js';
import Order from './models/Order.js';
import connectDB from './config/db.js';

dotenv.config();

connectDB();

const products = [...products1, ...products2, ...products3, ...products4];

const importData = async () => {
    try {
        await Order.deleteMany();
        await Product.deleteMany();
        await User.deleteMany();

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('admin123', salt);

        const createdUsers = await User.insertMany([
            {
                name: 'Admin User',
                email: 'admin@example.com',
                password: hashedPassword,
                isAdmin: true
            }
        ]);

        const adminUser = createdUsers[0]._id;

        const sampleProducts = products.map((product) => {
            const { _id, createdAt, updatedAt, ...rest } = product;
            return { ...rest, user: adminUser };
        });

        await Product.insertMany(sampleProducts);

        console.log('✅ Data Imported Successfully!');
        console.log(`   Admin email: admin@example.com`);
        console.log(`   Admin password: admin123`);
        process.exit();
    } catch (error) {
        console.error(`❌ Error: ${error.message}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Order.deleteMany();
        await Product.deleteMany();
        await User.deleteMany();
        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
