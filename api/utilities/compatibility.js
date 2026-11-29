
const BASE_POWER_WATT = 100;


const PSU_HEADROOM = 1.2;

function estimatePowerWatt({ cpu, gpu } = {})
{
    return BASE_POWER_WATT + (cpu ? cpu.tdp_watt : 0) + (gpu ? gpu.tdp_watt : 0);
}

function recommendedPsuWatt(parts)
{
    return Math.ceil(estimatePowerWatt(parts) * PSU_HEADROOM);
}

function maxTdpForPsu(psu, otherTdp = 0)
{
    return Math.floor(psu.power_watt / PSU_HEADROOM - BASE_POWER_WATT - otherTdp);
}

function checkCompatibility({ cpu, motherboard, ram, gpu, psu, pcCase } = {})
{
    const issues = [];

    if(cpu && motherboard && cpu.socket_id !== motherboard.socket_id)
    {
        issues.push({ field: "motherboard_id", message: `The processor (${cpu.name}) does not fit the socket of the motherboard (${motherboard.name})` });
    }

    if(ram && motherboard && ram.memory_type_id !== motherboard.memory_type_id)
    {
        issues.push({ field: "ram_id", message: `The memory (${ram.name}) has a different type than the motherboard (${motherboard.name}) supports` });
    }

    if(motherboard && pcCase)
    {
        const supported = (pcCase.formFactors || []).some(formFactor => formFactor.id === motherboard.form_factor_id);

        if(!supported) issues.push({ field: "case_id", message: `The case (${pcCase.name}) does not support the form factor of the motherboard (${motherboard.name})` });
    }

    if(gpu && pcCase && gpu.length_mm > pcCase.max_gpu_length_mm)
    {
        issues.push({ field: "gpu_id", message: `The graphics card (${gpu.name}) is too long for the case (${pcCase.name}): ${gpu.length_mm} mm > ${pcCase.max_gpu_length_mm} mm` });
    }

    if(psu && (cpu || gpu))
    {
        const required = recommendedPsuWatt({ cpu, gpu });

        if(psu.power_watt < required)
        {
            issues.push({ field: "psu_id", message: `The power supply (${psu.name}) is too weak: at least ${required} W is needed, it provides ${psu.power_watt} W` });
        }
    }

    return issues;
}

module.exports =
{
    BASE_POWER_WATT,
    PSU_HEADROOM,
    estimatePowerWatt,
    recommendedPsuWatt,
    maxTdpForPsu,
    checkCompatibility,
}
