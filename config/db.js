const mongoose = require('mongoose');

const DB_URI = "mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority";

const connectDB = async () => {
  try {
    await mongoose.connect(DB_URI);
    console.log('התחברות למסד הנתונים ב־MongoDB בוצעה בהצלחה');
  } catch (error) {
    console.error('שגיאה בהתחברות למסד הנתונים:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;