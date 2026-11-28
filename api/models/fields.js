const { DataTypes } = require("sequelize");

// Közös mezők, hogy ne kelljen minden modellben újra leírni

const id = () => (
{
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
});

const name = (length = 100) => (
{
    type: DataTypes.STRING(length),
    allowNull: false,

    validate:
    {
        notEmpty: true,
        len: [ 1, length ],
    },
});

const price = () => (
{
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,

    validate: { min: 0 },

    // A DECIMAL stringként jön vissza a MySQL-ből, ezért számmá alakítjuk
    get()
    {
        const value = this.getDataValue("price");

        return value === null ? null : Number(value);
    },
});

const positiveInt = () => (
{
    type: DataTypes.INTEGER,
    allowNull: false,

    validate: { min: 1 },
});

const foreignKey = ({ nullable = false } = {}) => (
{
    type: DataTypes.INTEGER,
    allowNull: nullable,
});

module.exports = { id, name, price, positiveInt, foreignKey };
