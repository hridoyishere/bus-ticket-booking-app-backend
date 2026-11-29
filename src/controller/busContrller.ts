import { Request, Response } from "express";
import { createBusSchema } from "../validations/bus.validation";
import { addBus } from "../services/bus.services";

export const CreateBus = async (req: Request, res: Response) => {
  try {
    const validation = createBusSchema.safeParse(req.body);

    console.log(req.body)

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid bus information",
      });
    }

    const bus = await addBus(validation.data);

    return res.status(201).json({
      success: true,
      message: bus.message,
    });
  } catch (error) {
    console.error("CreateBus Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
