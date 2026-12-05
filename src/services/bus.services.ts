
import db from "../config/db";
import { Bus } from "../blueprints/bus.blueprint";

export const addBus = async (data: Bus) => {
  const client = await db.connect();

  try {
    // 1. Start transaction
    await client.query("BEGIN");

    // 2. Insert bus information
    const busResult = await client.query(
      `INSERT INTO buses (
        name,
        type,
        "from",
        "to",
        departure,
        arrival,
        price,
        "imageUrl"
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
      RETURNING id`,
      [
        data.name,
        data.type,
        data.from,
        data.to,
        data.departure,
        data.arrival,
        data.price,
        data.imageUrl,
      ]
    );

    // 3. Get newly created bus ID
    const busId = busResult.rows[0].id;

    // 4. Generate seats and placeholders
    const values: (number | boolean | string)[] = [];
    const placeholders: string[] = [];

    for (let i = 1; i <= data.sits; i++) {
      const offset = (i - 1) * 4;

      placeholders.push(
        `($${offset + 1}, $${offset + 2}, $${offset + 3}, $${offset + 4})`
      );

      values.push(busId, i, false, "");
    }

    // 5. Bulk insert all seats
    if (values.length > 0) {
      await client.query(
        `INSERT INTO seats (
          bus_id,
          number,
          "isBooked",
          "passengerName"
        )
        VALUES ${placeholders.join(", ")}`,
        values
      );
    }

    // 6. Save everything
    await client.query("COMMIT");

    return {
      message: "Bus added successfully",
      busId,
      totalSeats: data.sits,
    };

  } catch (error) {
    // 7. Undo changes if something fails
    await client.query("ROLLBACK");

    throw error;

  } finally {
    // 8. Release database connection
    client.release();
  }
};

// GET ALL BUS
export const getAllBuses = async () => {
  const result = await db.query(`
    SELECT
      id,
      name,
      type,
      "from",
      "to",
      departure,
      arrival,
      price,
      "imageUrl"
    FROM buses
    ORDER BY id DESC
  `);

  return result.rows;
};
