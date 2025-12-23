import express from "express"
import { userC, getByID, createUser } from "./usersCTRLS.js"

const router = express.Router()

router.get("/", userC)

router.get("/:id", getByID)

router.post("/", createUser)

export default router