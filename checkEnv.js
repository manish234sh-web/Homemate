require('dotenv').config();

console.log('--- Environment Check ---');
console.log('PORT:', process.env.PORT || '❌ MISSING');
console.log('MONGO_URI:', process.env.MONGO_URI ? '✅ Loaded' : '❌ MISSING');
console.log('JWT_SECRET:', process.env.JWT_SECRET ? '✅ Loaded' : '❌ MISSING');
console.log('NODE_ENV:', process.env.NODE_ENV || '❌ MISSING');
console.log('--------------------------');