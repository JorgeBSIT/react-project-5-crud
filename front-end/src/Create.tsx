import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Create() {
    const navigate = useNavigate();

    const [student, setStudent] = useState({
        name: "",
        course: "",
        email: "",
        phone: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setStudent({ ...student, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const res = await axios.post("http://localhost:8800/student", student);
            console.log(res.data);
            navigate("/");
        } catch (error) {
            console.error("Create failed:", error);
            alert("Failed to create student");
        }
    };

    return (
        <>
        <div>
            <h1>Create Student</h1>
        </div>

        <form onSubmit={handleSubmit}>
            <div>
                <label>Name:</label><br />
                <input
                    type="text"
                    name="name"
                    value={student.name}
                    onChange={handleChange}
                    required
                />
            </div>

            <div>
                <label>Course:</label><br />
                <input
                    type="text"
                    name="course"
                    value={student.course}
                    onChange={handleChange}
                    required
                />
            </div>

            <div>
                <label>Email:</label><br />
                <input
                    type="email"
                    name="email"
                    value={student.email}
                    onChange={handleChange}
                    required
                />
            </div>

            <div>
                <label>Phone No:</label><br />
                <input
                    type="tel"
                    name="phone"
                    value={student.phone}
                    onChange={handleChange}
                    required
                />
            </div>

            <br />

            <button type="submit">Create</button>
        </form>
        </>
    )
}

export default Create