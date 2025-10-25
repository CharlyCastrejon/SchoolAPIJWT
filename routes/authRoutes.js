const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

const secretKey = process.env.SECRET_KEY;

const students = [
    { id: 1, username: "student1", password: "password1" },
    { id: 2, username: "student2", password: "password2" }
]

router.post('/login', (req, res) => {
    const { username, password } = req.body;

    const student = students.find((s) => s.username === username);

    if (!student || student.password != password){
        return res.status(401).json({ error: "Credenciales inválidas."} );
    }

    const token = jwt.sign({ studentId: student.id}, secretKey, { expiresIn: 30 });

    res.json( { token } );

})

module.exports = router;