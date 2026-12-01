import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
    const [students, setStudents] = useState([]);
    const [error, setError] = useState("");

    const API = "http://localhost:9999/students";

    // READ
    const getData = async () => {
        try {
            const res = await axios.get(API);
            setStudents(res.data);
            console.log(res.data);

        } catch (e) {
            setError(e.message);
        }
    };

    useEffect(() => {
        getData();
    }, []);

    // CREATE
    const newStudent = {
        name: "Hoang Van Son",
        age: 21,
        major: "SE"
    };

    const addData = async () => {
        try {
            const res = await axios.post(API, newStudent);
            console.log("Them thanh cong:", res.data);
            // Lay lai du lieu sau khi them
            await getData();

        } catch (e) {
            console.log("Them that bai:", e);
        }
    };


    return (
        <div className="App">
            <button onClick={addData}>
                Add Student
            </button>
        </div>
    );
}

export default App;