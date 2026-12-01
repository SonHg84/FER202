const Student = ({student}) => {
    return (
        <div>
            <p>{student.id} - {student.name} - {student.age}</p>
        </div>
    );
}

export default Student;