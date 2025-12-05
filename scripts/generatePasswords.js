// Script to generate hashed passwords for database setup
const bcrypt = require('bcryptjs');

async function generateHashedPasswords() {
  try {
    // Generate hashed password for 'admin123'
    const adminPassword = await bcrypt.hash('admin123', 10);
    console.log('='.repeat(60));
    console.log('HASHED PASSWORDS FOR DATABASE SETUP');
    console.log('='.repeat(60));
    console.log('\nAdmin Password (admin123):');
    console.log(adminPassword);
    
    // Generate hashed password for 'user123'
    const userPassword = await bcrypt.hash('user123', 10);
    console.log('\nUser Password (user123):');
    console.log(userPassword);
    
    console.log('\n' + '='.repeat(60));
    console.log('Copy these hashed passwords to your schema.sql file');
    console.log('='.repeat(60) + '\n');
  } catch (error) {
    console.error('Error generating passwords:', error);
  }
}

generateHashedPasswords();
