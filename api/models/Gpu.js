const { Model } = require("sequelize");

const { id, name, price, positiveInt, foreignKey } = require("./fields");

module.exports = (sequelize) =>
{
    class Gpu extends Model {};

    Gpu.init
    (
        {
            id: id(),

            name: name(),
            price: price(),
            length_mm: positiveInt(),
            tdp_watt: positiveInt(),
        },

        {
            sequelize,
            modelName: "Gpu",
            tableName: "gpus",
            freezeTableName: true,
            timestamps: false,
        },
    );

    return Gpu;
}
