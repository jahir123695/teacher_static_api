const express = require('express');
const app = express();
app.use(express.json());

let teacherList = [
    {id:1,name:'jahir',address:'amnour'},
    {id:2,name:'kaish',address:'sonho'},
    {id:3,name:'aditya',address:'patna'},
    {id:4,name:'pankaj',address:'chapra'},
    {id:5,name:'vikash',address:'katsa'},
];

app.get('/teachers', (request, response) => {
    response.status(200).json(teacherList);
});

app.post('/teachers', (request, response) => {
    const id = teacherList.length + 1;
    const name = request.body.name;
    const address = request.body.address;
    const subject = request.body.subject;
    const sallery = request.body.sallery;

    teacherList.push({ id: id, name: name, address: address, subject: subject, sallery: sallery });
    response.status(201).json(teacherList);
});

app.put('/teachers/:id', (request, response) => {
    const { id } = request.params;
    const { name, address, subject, sallery } = request.body;

    const findIndex = teacherList.findIndex(i => i.id == id);

    if (findIndex !== -1) {
        teacherList[findIndex] = {
            id: parseInt(id),
            name: name,
            address: address,
            subject: subject,
            sallery: sallery
        }

        response.status(200).json({
            message: "Teacher updated successfully",
            updatedTeacher: findIndex
        });
    } else {
        response.status(404).json({ message: "Teacher not found" });
    };
})

app.delete('/teachers/:id', (request, response) => {
    const id = request.params.id;
    const findIndex = teacherList.findIndex(i => i.id == id);
    teacherList.splice(findIndex, 1);

    response.status(200).json({ message: "teacher deleted successfully" });
});

app.listen(3000, () => {
    console.log('server running 3000');
})