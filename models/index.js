const Sequelize = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASS, {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    logging: false
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.User = require('./User')(sequelize, Sequelize);
db.Book = require('./Book')(sequelize, Sequelize);
db.BorrowedBook = require('./BorrowedBook')(sequelize, Sequelize);

// Associations
db.User.hasMany(db.BorrowedBook, { foreignKey: 'userId' });
db.BorrowedBook.belongsTo(db.User, { foreignKey: 'userId' });

db.Book.hasMany(db.BorrowedBook, { foreignKey: 'bookId' });
db.BorrowedBook.belongsTo(db.Book, { foreignKey: 'bookId' });

module.exports = db;