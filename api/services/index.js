const BaseRepository = require("../repositories/BaseRepository");
const UserRepository = require("../repositories/UserRepository");
const CpuRepository = require("../repositories/CpuRepository");
const MotherboardRepository = require("../repositories/MotherboardRepository");
const RamRepository = require("../repositories/RamRepository");
const GpuRepository = require("../repositories/GpuRepository");
const PsuRepository = require("../repositories/PsuRepository");
const CaseRepository = require("../repositories/CaseRepository");
const ConfigurationRepository = require("../repositories/ConfigurationRepository");

const EntityService = require("./EntityService");
const CaseService = require("./CaseService");
const UserService = require("./UserService");
const ConfigurationService = require("./ConfigurationService");

const name = (max = 100) => ({ type: "string", required: true, max });
const price = () => ({ type: "decimal", required: true, min: 0 });
const positiveInt = () => ({ type: "int", required: true, min: 1 });

module.exports = (db) =>
{


    const socketRepository = new BaseRepository(db.Sockets);
    const memoryTypeRepository = new BaseRepository(db.MemoryTypes);
    const formFactorRepository = new BaseRepository(db.FormFactors);

    const userRepository = new UserRepository(db.Users);

    const cpuRepository = new CpuRepository(db.Cpus);
    const motherboardRepository = new MotherboardRepository(db.Motherboards);
    const ramRepository = new RamRepository(db.Rams);
    const gpuRepository = new GpuRepository(db.Gpus);
    const psuRepository = new PsuRepository(db.Psus);
    const caseRepository = new CaseRepository(db.Cases);

    const configurationRepository = new ConfigurationRepository(db.Configurations);


    const socketService = new EntityService({ repository: socketRepository, label: "Socket", fields: { name: name(50) } });
    const memoryTypeService = new EntityService({ repository: memoryTypeRepository, label: "Memory type", fields: { name: name(50) } });
    const formFactorService = new EntityService({ repository: formFactorRepository, label: "Form factor", fields: { name: name(50) } });

    const cpuService = new EntityService(
    {
        repository: cpuRepository,
        label: "Processor",
        fields: { socket_id: positiveInt(), name: name(), price: price(), tdp_watt: positiveInt() },
        references: { socket_id: socketRepository },
    });

    const motherboardService = new EntityService(
    {
        repository: motherboardRepository,
        label: "Motherboard",
        fields: { socket_id: positiveInt(), memory_type_id: positiveInt(), form_factor_id: positiveInt(), name: name(), price: price() },
        references: { socket_id: socketRepository, memory_type_id: memoryTypeRepository, form_factor_id: formFactorRepository },
    });

    const ramService = new EntityService(
    {
        repository: ramRepository,
        label: "Memory",
        fields: { memory_type_id: positiveInt(), name: name(), price: price(), capacity_gb: positiveInt() },
        references: { memory_type_id: memoryTypeRepository },
    });

    const gpuService = new EntityService(
    {
        repository: gpuRepository,
        label: "Graphics card",
        fields: { name: name(), price: price(), length_mm: positiveInt(), tdp_watt: positiveInt() },
    });

    const psuService = new EntityService(
    {
        repository: psuRepository,
        label: "Power supply",
        fields: { name: name(), price: price(), power_watt: positiveInt() },
    });

    const caseService = new CaseService(
    {
        repository: caseRepository,
        formFactorRepository,
        label: "Case",
        fields: { name: name(), price: price(), max_gpu_length_mm: positiveInt() },
    });

    const userService = new UserService(userRepository);

    const configurationService = new ConfigurationService(
    {
        repository: configurationRepository,
        userRepository,
        partServices: { cpu: cpuService, motherboard: motherboardService, ram: ramService, gpu: gpuService, psu: psuService, case: caseService },
    });




    

    return {
        socketService,
        memoryTypeService,
        formFactorService,
        cpuService,
        motherboardService,
        ramService,
        gpuService,
        psuService,
        caseService,
        userService,
        configurationService,
    };
}
