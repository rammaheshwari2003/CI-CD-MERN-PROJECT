const express = require("express");
const router = express.Router();

const Task = require("../models/Task.model");
const validateTask = require("../utils/taskValidation");

// create task
router.post("/create", async(req, res)=>{
    try {
        if(!validateTask(req.body.title)) {
            return res.status(400).json({
                message: "Task title is required"
            });
        }
        
        const task = await Task.create(req.body);
        return res.status(201).json({ message: "Task create successfully", task });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

// Display all task
router.get("/getAll", async(req, res)=>{
        try {
            const tasks = await Task.find();
            return res.json({ message: "Tasks Display successfully" ,tasks});
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
});

// update task
router.put("/update/:id", async(req, res)=>{
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id, req.body, { new: true }
        );
        return res.json({ message: "Task update successfully" ,task});
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

// delete task
router.delete("/delete/:id", async(req, res)=>{
    try {
        await Task.findByIdAndDelete(req.params.id);
        return res.json({ message: "Task deleted successfully "});
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

module.exports = router;