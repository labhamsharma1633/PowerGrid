import dotenv from "dotenv";
import { connectDB } from "../config/db.js";

import Transformer from "../models/transformer.model.js";
import Pole from "../models/pole.model.js";

dotenv.config();

const seedDatabase = async () => {
  try {
    await connectDB();

    console.log("🌱 Seeding database...");

    // Remove old data
    await Pole.deleteMany({});
    await Transformer.deleteMany({});

    console.log("🗑 Old data deleted.");

    // Create Transformer
    const transformer = await Transformer.create({
      name: "DT-0112",
      location: {
        latitude: 12.967801,
        longitude: 77.595120,
      },
      capacity: 250,
      status: "ACTIVE",
    });

    console.log("✅ Transformer created.");

    // Root Pole
    const pole1 = await Pole.create({
      name: "P-024431",
      deviceId: "DEV-001",
      transformerId: transformer._id,
      parentPoleId: null,
      location: {
        latitude: 12.968214,
        longitude: 77.594612,
      },
      isRootPole: true,
    });

    // Branch 1
    const pole2 = await Pole.create({
      name: "P-024432",
      deviceId: "DEV-002",
      transformerId: transformer._id,
      parentPoleId: pole1._id,
      location: {
        latitude: 12.968450,
        longitude: 77.594800,
      },
    });

    const pole3 = await Pole.create({
      name: "P-024433",
      deviceId: "DEV-003",
      transformerId: transformer._id,
      parentPoleId: pole2._id,
      location: {
        latitude: 12.968700,
        longitude: 77.595050,
      },
    });

    const pole4 = await Pole.create({
      name: "P-024434",
      deviceId: "DEV-004",
      transformerId: transformer._id,
      parentPoleId: pole3._id,
      location: {
        latitude: 12.968950,
        longitude: 77.595250,
      },
    });

    // Branch 2
    const pole5 = await Pole.create({
      name: "P-024435",
      deviceId: "DEV-005",
      transformerId: transformer._id,
      parentPoleId: pole1._id,
      location: {
        latitude: 12.968420,
        longitude: 77.594300,
      },
    });

    const pole6 = await Pole.create({
      name: "P-024436",
      deviceId: "DEV-006",
      transformerId: transformer._id,
      parentPoleId: pole5._id,
      location: {
        latitude: 12.968700,
        longitude: 77.594100,
      },
    });

    console.log("✅ Pole network created.");

    console.log(`
Network Topology

            DT-0112
               │
          P-024431
          /      \\
   P-024432    P-024435
       │            │
   P-024433    P-024436
       │
   P-024434
`);

    console.log("🎉 Database seeded successfully.");

    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error.message);
    process.exit(1);
  }
};

seedDatabase();