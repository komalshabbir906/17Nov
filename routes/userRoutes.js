import express from "express";
const router = express.Router();

import { 
  createUser, 
  getAllUser, 
  updateUser, 
  patchUser, 
  deleteUser  
} from "../controller/userController.js";

// Routes
router.post("/create", createUser);
router.get("/getAll", getAllUser);
router.put("/update/:id", updateUser);
router.patch("/patch/:id", patchUser);
router.delete("/delete/:id", deleteUser); 

export default router;