module.exports = (sequelize) =>
{
    const Sockets = require("./Socket")(sequelize);
    const MemoryTypes = require("./MemoryType")(sequelize);
    const FormFactors = require("./FormFactor")(sequelize);

    const Users = require("./User")(sequelize);

    const Cpus = require("./Cpu")(sequelize);
    const Motherboards = require("./Motherboard")(sequelize);
    const Rams = require("./Ram")(sequelize);
    const Gpus = require("./Gpu")(sequelize);
    const Psus = require("./Psu")(sequelize);
    const Cases = require("./PcCase")(sequelize);

    const CaseFormFactors = require("./CaseFormFactor")(sequelize);

    const Configurations = require("./Configuration")(sequelize);

    //#region Sockets <> Cpus, Motherboards

    Sockets.hasMany(Cpus, { foreignKey: "socket_id", onDelete: "RESTRICT", onUpdate: "CASCADE", as: "cpus" });

    Cpus.belongsTo(Sockets, { foreignKey: "socket_id", as: "socket" });

    Sockets.hasMany(Motherboards, { foreignKey: "socket_id", onDelete: "RESTRICT", onUpdate: "CASCADE", as: "motherboards" });

    Motherboards.belongsTo(Sockets, { foreignKey: "socket_id", as: "socket" });

    //#endregion

    //#region MemoryTypes <> Motherboards, Rams

    MemoryTypes.hasMany(Motherboards, { foreignKey: "memory_type_id", onDelete: "RESTRICT", onUpdate: "CASCADE", as: "motherboards" });

    Motherboards.belongsTo(MemoryTypes, { foreignKey: "memory_type_id", as: "memoryType" });

    MemoryTypes.hasMany(Rams, { foreignKey: "memory_type_id", onDelete: "RESTRICT", onUpdate: "CASCADE", as: "rams" });

    Rams.belongsTo(MemoryTypes, { foreignKey: "memory_type_id", as: "memoryType" });

    //#endregion

    //#region FormFactors <> Motherboards

    FormFactors.hasMany(Motherboards, { foreignKey: "form_factor_id", onDelete: "RESTRICT", onUpdate: "CASCADE", as: "motherboards" });

    Motherboards.belongsTo(FormFactors, { foreignKey: "form_factor_id", as: "formFactor" });

    //#endregion

    //#region Cases <> FormFactors (N:M, összekötő tábla: CaseFormFactors)

    Cases.belongsToMany(FormFactors, { through: CaseFormFactors, foreignKey: "case_id", otherKey: "form_factor_id", as: "formFactors" });

    FormFactors.belongsToMany(Cases, { through: CaseFormFactors, foreignKey: "form_factor_id", otherKey: "case_id", as: "cases" });

    //#endregion

    //#region Users <> Configurations

    Users.hasMany(Configurations, { foreignKey: "user_id", onDelete: "CASCADE", onUpdate: "CASCADE", as: "configurations" });

    Configurations.belongsTo(Users, { foreignKey: "user_id", as: "user" });

    //#endregion

    //#region Configurations <> alkatrészek (egy konfigurációban egy alkatrész / típus)

    const partAssociations =
    [
        { model: Cpus, foreignKey: "cpu_id", as: "cpu" },
        { model: Motherboards, foreignKey: "motherboard_id", as: "motherboard" },
        { model: Rams, foreignKey: "ram_id", as: "ram" },
        { model: Gpus, foreignKey: "gpu_id", as: "gpu" },
        { model: Psus, foreignKey: "psu_id", as: "psu" },
        { model: Cases, foreignKey: "case_id", as: "case" },
    ];

    partAssociations.forEach(({ model, foreignKey, as }) =>
    {
        model.hasMany(Configurations, { foreignKey, onDelete: "SET NULL", onUpdate: "CASCADE" });

        Configurations.belongsTo(model, { foreignKey, as });
    });

    //#endregion

    return { Sockets, MemoryTypes, FormFactors, Users, Cpus, Motherboards, Rams, Gpus, Psus, Cases, CaseFormFactors, Configurations };
}
