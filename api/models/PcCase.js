const { Model } = require("sequelize");

const { id, name, price, positiveInt, foreignKey } = require("./fields");

module.exports = (sequelize) =>
{
    class PcCase extends Model {};

    PcCase.init
    (
        {
            id: id(),

            name: name(),
            price: price(),
            max_gpu_length_mm: positiveInt(),
        },

        {
            sequelize,
            modelName: "Case",
            tableName: "cases",
            freezeTableName: true,
            timestamps: false,
        },
    );

    return PcCase;
}
