const { Model } = require("sequelize");

const { id, name } = require("./fields");

module.exports = (sequelize) =>
{
    class MemoryType extends Model {};

    MemoryType.init
    (
        {
            id: id(),

            name: { ...name(50), unique: true },
        },

        {
            sequelize,
            modelName: "MemoryType",
            tableName: "memory_types",
            freezeTableName: true,
            timestamps: false,
        },
    );

    return MemoryType;
}
