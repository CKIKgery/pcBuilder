const { Model } = require("sequelize");

const { id, name } = require("./fields");

module.exports = (sequelize) =>
{
    class Socket extends Model {};

    Socket.init
    (
        {
            id: id(),

            name: { ...name(50), unique: true },
        },

        {
            sequelize,
            modelName: "Socket",
            tableName: "sockets",
            freezeTableName: true,
            timestamps: false,
        },
    );

    return Socket;
}
