const { Model } = require("sequelize");

const { id, name, foreignKey } = require("./fields");

module.exports = (sequelize) =>
{
    class Configuration extends Model {};

    Configuration.init
    (
        {
            id: id(),

            user_id: foreignKey(),

            name: name(),

            // Egy konfigurációban minden alkatrésztípusból legfeljebb egy lehet (ezért nullable)
            cpu_id: foreignKey({ nullable: true }),

            motherboard_id: foreignKey({ nullable: true }),

            ram_id: foreignKey({ nullable: true }),

            gpu_id: foreignKey({ nullable: true }),

            psu_id: foreignKey({ nullable: true }),

            case_id: foreignKey({ nullable: true }),
        },

        {
            sequelize,
            modelName: "Configuration",
            tableName: "configurations",
            freezeTableName: true,
            updatedAt: false,
            createdAt: "created_at",
        },
    );

    return Configuration;
}
