const Employee = require("../models/employee.model");

exports.getAll = async(req, res,next) =>{
    try {
        const employees = await Employee.find();
        res.status(200).json(employees);
    } catch (error) {
        next(error);
    }
}

exports.getById = async(req,res,next) =>{
   try {
     const employee = await Employee.findById(req.params.id)
     if(!employee) res.status(404).json({message:"Employee not found"})
     res.status(200).json(employee);
   } catch (error) {
    next(error)
   }
}

exports.create = async (req, res, next) => {
    try {
        const { name, email, salary } = req.body;
        const newEmployee = new Employee({ name, email, salary });
        await newEmployee.save();
        res.status(201).json({ message: "Employee created", employee: newEmployee });
    } catch (error) {
        next(error);
    }
}

exports.update = async(req,res,next)=>{
    try {
        const emp = await Employee.findByIdAndUpdate(req.params.id,req.body,{new:true});
        if(!emp) res.status(404).json({message:"Employee not found"})
        res.status(200).json({message:"Employee Updated",employee:emp});
    } catch (error) {
        next(error);
    }
}

exports.delete = async(req,res,next)=>{
    try {
       const employee= await Employee.findByIdAndDelete(req.params.id);
       if(!employee) res.status(404).json({message:"Employee not found"})
    res.json({message:"Employee Deleted"}); 
    } catch (error) {
        next(error); 
    }
}