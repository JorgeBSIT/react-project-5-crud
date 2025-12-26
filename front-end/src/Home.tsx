import axios from 'axios';
import React, { useEffect, useState } from 'react'

interface Student {
    id: number,
    name: string,
    course: string,
    email: string,
    phone:string
}

function Home() {
    const [students, setStudents] = useState<Student[]>([]);

    useEffect(() => {
        axios.get<Student[]>("http://localhost:8800/student")
        .then(res => setStudents(res.data))
        .catch(err => console.error(err));
    }, []);

    return (
    <>
        <div>
            <h1>Student List</h1>
        </div>
        <div>
            <button>Add+</button>
        </div>
        <div>
            <table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Course</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        students.map((data) => (
                            <tr key={data.id}>
                                <td>{data.id}</td>
                                <td>{data.name}</td>
                                <td>{data.course}</td>
                                <td>{data.email}</td>
                                <td>{data.phone}</td>
                                <td>
                                    <button>read</button>
                                    <button>edit</button>
                                    <button>delete</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    </>
    )
}

export default Home