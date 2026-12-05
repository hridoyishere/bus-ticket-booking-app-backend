import { Request, Response } from "express";
import { createBusSchema } from "../validations/bus.validation";
import { addBus, getAllBuses } from "../services/bus.services";
import { streamUpload } from "../middleware/upload_image";

export const CreateBus = async (req: Request, res: Response) => {
  try {
    // 1. Validate request body (without imageUrl)
    const validation = createBusSchema.omit({ imageUrl: true }).safeParse({
      ...req.body,
      price: Number(req.body.price),
      sits: Number(req.body.sits),
    });

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid bus information",
        errors: validation.error.flatten(),
      });
    }

    // 2. Check image
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Bus image is required",
      });
    }

    // 3. Upload image to Cloudinary
    const uploadResult: any = await streamUpload(req.file, "buses");
    const finalImageUrl = uploadResult.secure_url;

    // 4. Save bus with Cloudinary image URL
    const bus = await addBus({
      ...validation.data,
      imageUrl: finalImageUrl,
    });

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
// GET ALL BUS---------
export const GetBus = async (req: Request, res: Response) => {
  try {
    const buses = await getAllBuses();

    return res.status(200).json({
      success: true,
      message: "Buses fetched successfully",
      data: buses,
    });
  } catch (error) {
    console.error("GetBus Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch buses",
    });
  }
};
