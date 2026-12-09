import { Router } from "express";

import {check, checkDb} from "../controllers/health.controller.js"


export const healthRouter = Router()

healthRouter.get("/", check)
healthRouter.get("/db", checkDb)
