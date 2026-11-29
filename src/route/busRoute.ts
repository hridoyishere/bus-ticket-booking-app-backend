import { Router } from "express";
import { CreateBus } from "../controller/busContrller";
const router = Router();

router.post("/create/bus", CreateBus);

export default router;
