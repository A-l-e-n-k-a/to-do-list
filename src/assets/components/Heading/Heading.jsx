/* eslint-disable react/prop-types */
import "./Heading.css";

function Heading(props) {
  return (
    <div className="top">
      <h1>{props.title}</h1>
    </div>
  );
}

export default Heading;
