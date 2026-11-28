const { Model, DataTypes } = require("sequelize");

const { id } = require("./fields");

module.exports = (sequelize) =>
{
    class User extends Model {};

    User.init
    (
        {
            id: id(),

            email:
            {
                type: DataTypes.STRING(255),
                unique: true,
                allowNull: false,

                validate:
                {
                    isEmail: { msg: "Az email cím formátuma nem megfelelő." },
                },
            },

            password_hash:
            {
                type: DataTypes.STRING,
                allowNull: false,
            },

            role:
            {
                type: DataTypes.ENUM("USER", "ADMIN"),

                defaultValue: "USER",

                allowNull: false,

                validate:
                {
                    isIn:
                    {
                        args: [ [ "USER", "ADMIN" ] ],

                        msg: "Nem lehet ilyen role-al felvenni ezt a usert.",
                    },
                },
            },
        },

        {
            sequelize,
            modelName: "User",
            tableName: "users",
            freezeTableName: true,
            timestamps: false,

            // A jelszó hash alapból SOHA ne kerüljön lekérdezésbe (csak bejelentkezéskor: unscoped)
            defaultScope:
            {
                attributes: { exclude: [ "password_hash" ] },
            },
        },
    );

    return User;
}
