import "./NavBar.css";
import "../SearchBar/SearchBar";
import SearchBar from "../SearchBar/SearchBar";

function NavBar() {
  return (
    <>
      <nav className="navbar">
        <h1>Mine Geology Division</h1>
        <div className="search-bar">
          <SearchBar />
        </div>
        <ul>
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/geology">Geology</a>
          </li>
          <li>
            <a href="/getechnical">Geotechnical</a>
          </li>
          <li>
            <a href="/about">About</a>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default NavBar;
