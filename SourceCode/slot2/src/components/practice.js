// import db from "../data/db";

// const Exercie = () => {
//     const classes = db.classes;
//     const subjects = db.subjects;

//     // lay ra danh sach class
//     const classList = classes.map((c)=> {
//         const subject = subjects.find((s) => s.id === c.subjectId);

//         return {
//             className: c.className,
//             subjectCode: subject.code,
//             subjectName: subject.name,
//             lectureName: c.lecturerName,
//             credits: subject.credits,
//             totalStudents: c.enrollments.filter(en => en.status === "enrolled").length
//         };
//     })
//     console.log("====check students===")

//     console.log(classList);
    
//     console.log("====ex===")
//     // GOM NHOM
//     const grouped = classList.reduce((acc, c) => {
//         const lectureName = c.lectureName;

//         if (!acc[lectureName]) {
//             acc[lectureName] = {
//                 lectureName: lectureName,
//                 subjects: [],
//                 totalClasses: 0,
//                 totalCredits: 0,
//                 totalEnrollStudents: 0
//             }
//         }

//         if (!acc[lectureName].subjects.includes(c.subjectCode)) {
//             acc[lectureName].subjects.push(c.subjectCode);
//         }

//         acc[lectureName].totalClasses += 1;
//         acc[lectureName].totalCredits += c.credits;
//         acc[lectureName].totalEnrollStudents += c.totalStudents;

//         return acc;
//     }, {});

//     console.log(grouped);
//     // Thong ke sinh vien trong moi lop
//     // const ex1 = classes.reduce((acc))

//     return <h1>Hello</h1>;
// }

// export default Exercie;