import Student from "./StudentItem";

const StudentList = ({students}) => {
    return (
        <div>
            {students.map((s) => (
                <Student student={s}/>
            ))}
        </div>
    );
}

export default StudentList;