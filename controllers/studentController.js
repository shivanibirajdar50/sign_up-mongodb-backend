const Student = require('../models/Student')

exports.insertUser = async (req, res) => {
    try {

        const { rollNo, fullName, department, CGPA } = req.body

        await Student.create({
            rollNo: rollNo,
            fullName: fullName,
            department: department,
            CGPA: CGPA
        })

        res.json({ status: true, message: 'Student added successfully' })

    }
    catch (err) {
        console.log(err)
        res.json({ status: false, message: 'Internal server error!!' })
    }
}



exports.getUsers = async (req, res) => {
    try {

        const students = await Student.find();

        res.json({
            status: true,
            data: students
        });

    }
    catch (err) {
        console.log(err)
        res.json({ status: false, message: 'Internal server error!!' })
    }
}



exports.updateUser = async (req, res) => {
    try {

        const { id } = req.params;

        const updated = await Student.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        );

        res.json({
            status: true,
            data: updated
        });

    }
    catch (err) {
        console.log(err)
        res.json({ status: false, message: 'Internal server error!!' })
    }
}



exports.deleteUser = async (req, res) => {
    try {

        const { id } = req.params;

        await Student.findByIdAndDelete(id);

        res.json({
            status: true,
            message: "Student deleted successfully"
        });

    }
    catch (err) {
        console.log(err)
        res.json({ status: false, message: 'Internal server error!!' })
    }
}