const { Model } = require("sequelize");

const { id, name } = require("./fields");

module.exports = (sequelize) =>
{
    class FormFactor extends Model {};

    FormFactor.init
    (
        {
            id: id(),

            name: { ...name(50), unique: true },
        },

        {
            sequelize,
            modelName: "FormFactor",
            tableName: "form_factors",
            freezeTableName: true,
            timestamps: false,
        },
    );

    return FormFactor;
}
