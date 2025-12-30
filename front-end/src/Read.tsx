import axios from 'axios';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom'

interface Student {
    id: number,
    name: string,
    course: string,
    email: string,
    phone: string
}

function Read() {
    const {id} = useParams<{id: string}>();
    const [student, setStudent] = useState<Student | null>(null);

    axios.get(`http://localhost:8800/read/${id}`)
    .then(res => {
        setStudent(res.data);
    })
    .catch(err => console.error(err));

    return (
    <>
    <div>
        <h1>Read Student</h1>
    </div>
    <div>
        <label>Name: {student?.name}</label>
    </div>
    <div>
        <label>Course: {student?.course}</label>
    </div>
    <div>
        <label>Email: {student?.email}</label>
    </div>
    <div>
        <label>Phone: {student?.phone}</label>
    </div>
    <div>
        <Link to="/">back</Link>
        <Link to={`/update/${id}`}>update</Link>
    </div>
    </>
    )
}

export default Read