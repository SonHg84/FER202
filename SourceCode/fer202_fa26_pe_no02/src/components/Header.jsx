const Header = ({ url }) => {
  return (
    <div className="header-top">
      <h2 className="fix-color">Lecture Workload</h2>
      <h2 className="fix-url">{window.location.href}</h2>
    </div>
  );
};

export default Header;
