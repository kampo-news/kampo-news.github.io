const mongoose = require('mongoose');
const { connectDB } = require('./database');
const { exportArticles } = require('./export_articles');

async function main() {
  try {
    await connectDB();
    await exportArticles();
  } catch (err) {
    console.error('Sync error:', err);
    process.exit(1);
  } finally {
    try { await mongoose.disconnect(); } catch (e) {}
  }
}
main();
