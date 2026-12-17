import mongoose from"mongoose";

const employeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique:true,
        lowercase: true
    },
    department: {
        type: String,
        required:[true,"Department is required"]
    },
    salary: {
        type: Number,
        required: [true,"Salary data required"]
    },
    
})

const Employee = mongoose.model("Employee",employeeSchema)
export default Employee;