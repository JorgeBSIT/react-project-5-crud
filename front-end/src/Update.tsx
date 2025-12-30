import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

interface Student {
    id: number;
    name: string;
    course: string;
    email: string;
    phone: string;
}

function Update() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    const [formData, setFormData] = useState<Student>({
        id: 0,
        name: "",
        course: "",
        email: "",
        phone: ""
    });

    useEffect(() => {
        axios.get(`http://localhost:8800/read/${id}`)
            .then(res => {
                setFormData(res.data);
            })
            .catch(err => console.error(err));
    }, [id]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            await axios.put(`http://localhost:8800/student/${id}`, {
                name: formData.name,
                course: formData.course,
                email: formData.email,
                phone: formData.phone
            });

            navigate("/");
        } catch (error) {
            console.error("Update failed:", error);
            alert("Failed to update student");
        }
    };

    return (
        <>
            <h1>Update Student</h1>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name:</label><br />
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Course:</label><br />
                    <input
                        type="text"
                        name="course"
                        value={formData.course}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Email:</label><br />
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Phone No:</label><br />
                    <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                    />
                </div>

                <br />
                <Link to="/">Back</Link>
                <button type="submit">Update</button>
            </form>
        </>
    );
}

export default Update;
