const { Model } = require("sequelize");

const { id, name, price, positiveInt, foreignKey } = require("./fields");

module.exports = (sequelize) =>
{
    class Motherboard extends Model {};

    Motherboard.init
    (
        {
            id: id(),

            socket_id: foreignKey(),
            memory_type_id: foreignKey(),
            form_factor_id: foreignKey(),
            name: name(),
            price: price(),
        },

        {
            sequelize,
            modelName: "Motherboard",
            tableName: "motherboards",
            freezeTableName: true,
            timestamps: false,
        },
    );

    return Motherboard;
}
