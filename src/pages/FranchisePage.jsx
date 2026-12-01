import { Link } from "react-router-dom";
import Franchises from "../components/sections/Franchises";
export default function FranchisePage({ results }) {
  return (
    <div className="inner-page">
      <div className="inner-page-intro">
        <span>BUILD WITH US</span>
        <h1>Find your franchise opportunity</h1>
        <p>
          Explore business opportunities and take the next step with Career Lab
          Consulting.
        </p>
        <Link className="btn" to="/become-a-franchisee">
          Become a Franchisee
        </Link>
      </div>
      <Franchises results={results} />
    </div>
  );
}
