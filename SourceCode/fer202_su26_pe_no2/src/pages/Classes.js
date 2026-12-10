import ClassFilter from "../components/ClassFilter";
import ClassList from "../components/ClassList";

const Classes = ({
  status,
  setStatus,
  subject,
  setSubject,
  classList,
  classOri,
  subjects,
}) => {
  return (
    <>
      <div className="header-top">
        <h3>Attendance System </h3>
        <h3 className="header-btn">Class</h3>
      </div>
      <div className="header-bottom">
        <h1>Class List</h1>
        <p>Manage and view attendance by class</p>
      </div>
      <div className="filter">
        {" "}
        <ClassFilter
          status={status}
          setStatus={setStatus}
          subject={subject}
          setSubject={setSubject}
          subjects={subjects}
        />
      </div>
      {status!=="" ? (<p>Showing {classList.length} of {classOri.length} class with status {status}</p>) : ""}
      {subject!=="" ? (<p>Showing {classList.length} of {classOri.length} class with for {subject}</p>) : ""}
      <ClassList classList={classList} />
    </>
  );
};

export default Classes;
