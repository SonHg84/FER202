const Roster = ({class_info}) => {
  return (
    <>
      <>
        <div class="header">
          <h4>{class_info.code}</h4>
          <h5>{window.location.href}</h5>
        </div>
        <div class="header_body">
          <h1>Class List</h1>
          <p class="header_note">Manage all classes arross subjects</p>
        </div>
      </>
    </>
  );
};

export default Roster;
