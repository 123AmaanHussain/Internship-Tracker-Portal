const bcrypt = require('./backend/node_modules/bcrypt');
const mysql = require('./backend/node_modules/mysql2/promise');
require('./backend/node_modules/dotenv').config({ path: './backend/.env' });

async function setupDemoAccounts() {
    console.log('Setting up demo accounts in the database...\n');

    try {
        // Create connection to MySQL server with the database
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: 'internship_portal'
        });

        // Demo accounts to create
        const demoAccounts = [
            { email: 'admin@gmail.com', password: 'admin@123', userType: 'admin' },
            { email: 'admin@example.com', password: 'admin123', userType: 'admin' },
            { email: 'demo.student@example.com', password: 'demostudent123', userType: 'student' },
            { email: 'demo.company@example.com', password: 'democompany123', userType: 'company' },
            { email: 'demo.college@example.com', password: 'democollege123', userType: 'college' }
        ];

        for (const account of demoAccounts) {
            try {
                // Hash the password
                const salt = await bcrypt.genSalt(10);
                const hashedPassword = await bcrypt.hash(account.password, salt);

                // Insert or update the user
                const query = `
          INSERT INTO users (email, password, user_type) 
          VALUES (?, ?, ?)
          ON DUPLICATE KEY UPDATE password = ?
        `;

                await connection.execute(query, [account.email, hashedPassword, account.userType, hashedPassword]);

                console.log(`✓ ${account.userType.toUpperCase()}: ${account.email} / ${account.password}`);
            } catch (err) {
                console.log(`✗ Failed to create ${account.email}:`, err.message);
            }
        }

        console.log('\n=== Demo Accounts Setup Complete! ===\n');
        console.log('You can now login with any of these accounts:');
        console.log('');
        console.log('ADMIN ACCOUNTS:');
        console.log('  • admin@gmail.com / admin@123');
        console.log('  • admin@example.com / admin123');
        console.log('');
        console.log('STUDENT ACCOUNT:');
        console.log('  • demo.student@example.com / demostudent123');
        console.log('');
        console.log('COMPANY ACCOUNT:');
        console.log('  • demo.company@example.com / democompany123');
        console.log('');
        console.log('COLLEGE ACCOUNT:');
        console.log('  • demo.college@example.com / democollege123');
        console.log('');

        // Close the connection
        await connection.end();

    } catch (error) {
        console.error('Error setting up demo accounts:', error);
    }
}

// Run the setup
setupDemoAccounts()
    .then(() => {
        process.exit(0);
    })
    .catch(err => {
        console.error('Failed to set up demo accounts:', err);
        process.exit(1);
    });
