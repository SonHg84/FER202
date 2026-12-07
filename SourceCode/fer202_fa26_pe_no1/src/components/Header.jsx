const Header = ({url_link}) => {
  return (
    <>
      <div className="header">
        <h4>Class List</h4>
        <h5>{url_link}</h5>
      </div>
      <div className="header_body">
        <h1>Class List</h1>
        <p className="header_note">Manage all classes arross subjects</p>
      </div>
    </>
  );
};

export default Header;
