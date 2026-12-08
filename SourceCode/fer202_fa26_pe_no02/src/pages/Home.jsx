import Header from "../components/Header";
import SubjectFilter from "../components/LecturerFilter";
import ListLecturer from "../components/ListLecturer";

const Home = ({ lecturers, subject, subjectsSet, handleSubject, setKeyword, keyword }) => {
  return (
    <>
      <Header url={window.location.href} />
      <SubjectFilter
        subject={subject}
        handleSubject={handleSubject}
        keyword={keyword}
        subjectes={subjectsSet}
        setKeyword={setKeyword}
      />
      <ListLecturer lecturers={lecturers} />
    </>
  );
};

export default Home;