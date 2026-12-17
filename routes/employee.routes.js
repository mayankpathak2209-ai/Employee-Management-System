import express from "express"
const router = express.Router()
import {
    getAllEmployees,
    createEmployee,
    getEmployeeById,
    updateEmployeeById,
    deleteEmployeeById
} from '../controllers/employee.js'

router.get('/', getAllEmployees)
router.post('/', createEmployee)
router.get('/:id', getEmployeeById)
router.put('/:id', updateEmployeeById)
router.delete('/:id', deleteEmployeeById)

export default router 