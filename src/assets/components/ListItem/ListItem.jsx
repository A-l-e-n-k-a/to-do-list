/* eslint-disable react/prop-types */

import "./ListItem.css";

function ListItem(props) {
  // function handleClick() {

  // }

  return (
    // TEST
    // <li key={props.key}>
    //   <span style={{ textDecoration: textStyle }} onClick={handleClick}>
    //     {props.item}
    //   </span>
    // </li>

    <li key={props.key}>
      <span
        onClick={() => {
          props.changeStatus(props.id);
          console.log("ListItem.onClick" + props.item);
        }}
        style={{ textDecoration: props.item.isDone ? "line-through" : "none" }}
      >
        {props.item.text}
      </span>
    </li>
  );
}

export default ListItem;
