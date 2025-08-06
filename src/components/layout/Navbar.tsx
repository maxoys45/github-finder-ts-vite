import { Link } from "react-router-dom";

const Navbar = ({ title = "Github finder" }: { title: string }) => (
  <nav className="navbar bg-primary">
    <h2>{title}</h2>

    <ul>
      <li>
        <Link to="../">Home</Link>
      </li>
      <li>
        <Link to="../about">About</Link>
      </li>
    </ul>
  </nav>
);

export default Navbar;
