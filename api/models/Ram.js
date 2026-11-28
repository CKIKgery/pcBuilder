const { Model } = require("sequelize");

const { id, name, price, positiveInt, foreignKey } = require("./fields");

module.exports = (sequelize) =>
{
    class Ram extends Model {};

    Ram.init
    (
        {
            id: id(),

            memory_type_id: foreignKey(),
            name: name(),
            price: price(),
            capacity_gb: positiveInt(),
        },

        {
            sequelize,
            modelName: "Ram",
            tableName: "rams",
            freezeTableName: true,
            timestamps: false,
        },
    );

    return Ram;
}
