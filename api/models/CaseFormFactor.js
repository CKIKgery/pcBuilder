const { Model } = require("sequelize");

const { foreignKey } = require("./fields");

module.exports = (sequelize) =>
{
    class CaseFormFactor extends Model {};

    // Összekötő tábla: egy ház több formfaktort is fogadhat, egy formfaktor több házba is befér
    CaseFormFactor.init
    (
        {
            case_id: { ...foreignKey(), primaryKey: true },

            form_factor_id: { ...foreignKey(), primaryKey: true },
        },

        {
            sequelize,
            modelName: "CaseFormFactor",
            tableName: "case_form_factors",
            freezeTableName: true,
            timestamps: false,
        },
    );

    return CaseFormFactor;
}
