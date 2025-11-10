module.exports = (sequelize, DataTypes) => {
    return sequelize.define('BorrowedBook', {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        borrowDate: { type: DataTypes.DATEONLY, defaultValue: DataTypes.NOW },
        returnDate: { type: DataTypes.DATEONLY },
        status: { 
            type: DataTypes.ENUM('Borrowed', 'Returned'), 
            defaultValue: 'Borrowed' 
        }
    });
};