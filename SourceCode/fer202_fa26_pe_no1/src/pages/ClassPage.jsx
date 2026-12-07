import ClassFilter from "../components/ClassFilter";
import ClassList from "../components/ClassList";
import Header from "../components/Header";

const ClassPage = ({
  statuses,
  keyword,
  setKeyword,
  status,
  handleStatus,
  classDetails,
}) => {
  return (
    <>
      <Header url_link={window.location.href} />
      <ClassFilter
        statuses={statuses}
        keyword={keyword}
        setKeyword={setKeyword}
        status={status}
        handleStatus={handleStatus}
      />
      <ClassList class_items={classDetails} />
    </>
  );
};

export default ClassPage;
