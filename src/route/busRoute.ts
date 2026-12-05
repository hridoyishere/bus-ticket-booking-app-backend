import { Router } from "express";
import upload from "../config/cloudinary";
import { CreateBus, GetBus } from "../controller/busContrller";
const router = Router();

router.post("/create/bus", upload.single("image"), CreateBus);
router.get("/get/all/buses", GetBus);

export default router;
