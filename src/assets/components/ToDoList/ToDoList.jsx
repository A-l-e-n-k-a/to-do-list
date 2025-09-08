/* eslint-disable react/prop-types */

import ListItem from "../ListItem/ListItem";

function ToDoList(props) {
  return (
    <ul>
      {props.list.map((item) => (
        <ListItem
          item={item}
          key={item.id}
          id={item.id}
          changeStatus={props.changeStatus}
        />
      ))}
    </ul>
  );
}

export default ToDoList;
