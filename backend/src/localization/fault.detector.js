export const detectFault = (telemetryData) => {
    let lastOnPole = null;

    for (const telemetry of telemetryData) {

        if (telemetry.status === "ON") {
            lastOnPole = telemetry;
            continue;
        }

        if (telemetry.status === "OFF") {

            // Ignore invalid OFF packets
            if (!lastOnPole) {
                continue;
            }

            return {
                faultStartPole: lastOnPole.poleId,
                faultEndPole: telemetry.poleId,
            };
        }
    }

    return null;
};