// const mongoose = require("mongoose");

// const connectMongo = async () => {
//   try {
//     await mongoose.connect("mongodb://127.0.0.1:27017/myapp_mongo", {
//       useNewUrlParser: true,
//       useUnifiedTopology: true,
//     });
//     console.log("MongoDB connected successfully");
//   } catch (error) {
//     console.error("MongoDB connection failed:", error.message);
//     process.exit(1);
//   }
// };
// module.exports = connectMongo;

const { Sequelize } = require("sequelize");
const sequelize = new Sequelize("myapp_mysql", "root", "password", {
  host: "localhost",
  dialect: "mysql",
});
const connectMySQL = async () => {
  try {
    await sequelize.authenticate();
    console.log("MySQL connected successfully");
  } catch (error) {
    console.error("MySQL connection failed:", error);
    process.exit(1);
  }
};
module.exports = { sequelize, connectMySQL };
