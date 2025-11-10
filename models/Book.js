module.exports = (sequelize, DataTypes) => {
    return sequelize.define('Book', {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        title: { type: DataTypes.STRING, allowNull: false },
        author: { type: DataTypes.STRING, allowNull: false },
        isbn: { type: DataTypes.STRING, unique: true, allowNull: false },
        quantity: { type: DataTypes.INTEGER, defaultValue: 1, allowNull: false },
        availableQuantity: { type: DataTypes.INTEGER, defaultValue: 1, allowNull: false }
    });
};