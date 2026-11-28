const { Model } = require("sequelize");

const { id, name, price, positiveInt, foreignKey } = require("./fields");

module.exports = (sequelize) =>
{
    class Cpu extends Model {};

    Cpu.init
    (
        {
            id: id(),

            socket_id: foreignKey(),
            name: name(),
            price: price(),
            tdp_watt: positiveInt(),
        },

        {
            sequelize,
            modelName: "Cpu",
            tableName: "cpus",
            freezeTableName: true,
            timestamps: false,
        },
    );

    return Cpu;
}
