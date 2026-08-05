import axios from "axios";

const API_URL = "http://localhost:5000/api/telemetry";

// Generate unique sequence numbers for every simulation
let sequenceNumber = Date.now();

const telemetrySequence = [
  {
    poleId: "6a720bc9dac54f9922445061",
    status: "ON",
  },
  {
    poleId: "6a720bc9dac54f9922445062",
    status: "ON",
  },
  {
    poleId: "6a720bc9dac54f9922445063",
    status: "OFF",
  },
  {
    poleId: "6a720bc9dac54f9922445064",
    status: "OFF",
  },
];

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const runSimulation = async () => {
  console.log("Starting Fault Simulation...\n");

  for (const packet of telemetrySequence) {
    try {
      const payload = {
        ...packet,
        sequenceNumber: sequenceNumber++,
        timestamp: new Date(),
      };

      const response = await axios.post(API_URL, payload);

      console.log(
        `${packet.poleId} -> ${packet.status} | Sequence: ${payload.sequenceNumber}`
      );

      console.log(response.data.message);

      await delay(1000);
    } catch (error) {
      console.error(
        `Failed for ${packet.poleId}:`,
        error.response?.data || error.message
      );
    }
  }

  console.log("\nSimulation Completed.");
};

runSimulation();