// Runs before every test file. Values set here win over the .env file
// (dotenv never overwrites variables that already exist).
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-secret-that-is-long-enough-for-tests-123';
process.env.DB_FILE = ':memory:'; // never touch the real data/db.json
process.env.LOG_LEVEL = 'silent';
