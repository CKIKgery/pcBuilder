const { Model } = require("sequelize");

const { id, name, price, positiveInt, foreignKey } = require("./fields");

module.exports = (sequelize) =>
{
    class Psu extends Model {};

    Psu.init
    (
        {
            id: id(),

            name: name(),
            price: price(),
            power_watt: positiveInt(),
        },

        {
            sequelize,
            modelName: "Psu",
            tableName: "psus",
            freezeTableName: true,
            timestamps: false,
        },
    );

    return Psu;
}
