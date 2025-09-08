import "./Button.css";

function Button(props) {
  // eslint-disable-next-line react/prop-types
  return (
    <button onClick={props.function} style={{ textDecoration: props.style }}>
      {props.text}
    </button>
  );
}

export default Button;
