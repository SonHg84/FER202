import ClassFilter from "../components/ClassFilter";
import ClassList from "../components/ClassList";

const Classes = ({keyword, setKeyword, status, setStatus, statuses, classList}) => {
  return (
    <>
      <div className="header">
        <div className="header-left">Class List</div>
        <div className="header-right">{window.location.href}</div>
      </div>
      <div className="header-bottom">
        <div className="header-bottom-fs">Class List</div>
        <div>Manage all classes across subjects</div>
      </div>
      <div>
        <ClassFilter
          keyword={keyword}
          setKeyword={setKeyword}
          status={status}
          setStatus={setStatus}
          statuses={statuses}
        />
        <ClassList classList={classList} />
      </div>
    </>
  );
};

export default Classes;
