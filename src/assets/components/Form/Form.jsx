/* eslint-disable react/prop-types */
import Button from "../Button/Button";
// TEST
import ToDoList from "../ToDoList/ToDoList";

function Form(props) {
  return (
    <div>
      <form>
        <input
          onChange={props.handleChange}
          value={props.value}
          name="list item"
          onClick={props.changeStatus}
        />
        <Button function={props.addItem} text="Add" />

        <ToDoList
          list={props.list}
          key={props.key}
          id={props.id}
          changeStatus={props.changeStatus}
        />
      </form>
    </div>
  );
}

export default Form;
