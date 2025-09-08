import { useState } from "react";
import "./App.css";
import Button from "../Button/Button";
import Heading from "../Heading/Heading";
import Form from "../Form/Form";

function App() {
  // text typed by the user in the input field

  const [inputText, setInputText] = useState("");

  // the entire to do list. individual list items are stored in []
  const [list, setList] = useState([]);

  // when user types in text in input field it gets stored in a state hook as inputText and get displayed in the input field.
  function handleChange(event) {
    const newValue = event.target.value;
    setInputText(newValue);
    console.log("this is inputText:" + inputText);
  }

  function addItem(event) {
    // onClick in forms behaves like submit which refresh the page. this behaviour can be prevented with the below
    event.preventDefault();

    // setList captures previous value and then returns [] prevValue using spread operator and inputText
    setList((prevValue) => [
      ...prevValue,

      // *********** id:list.length needs to be changed to a unique number. this is because when I delete an item from an array which already had assigned id, it will duplicate it and I have two items with the same id. Look at console.log after you cross and delete only crossed items. and then try to add another item to the list. *******
      {
        // change this tomorrow but figure out how the bit about index in TODoList.jsx
        // id: Date.now(),
        id: Date.now(),
        key: Date.now(),
        text: inputText,
        isDone: false,
      },
    ]);
    // console.log("This is list:" + list);

    // console.log("This is list: " + list);

    // setList((prevValue) => {
    //   console.log(prevValue);
    //   return [prevValue];
    // });

    console.log(list);
    setInputText("");
  }

  function deleteAll() {
    setList([]);
  }

  function changeStatus(id) {
    setList(
      list.map((item) => {
        if (id === item.id) {
          // Create a *new* object with toggled status
          // updating objects inside arrays
          // https://react.dev/learn/updating-arrays-in-state#updating-objects-inside-arrays

          // simplify  below with ternary operator
          // new status changed from string to boolean
          let newIsDone = false;

          item.isDone ? (newIsDone = false) : (newIsDone = true);

          // test
          // if (item.status === "todo") {
          //   newStatus = "done";
          // } else {
          //   newStatus = "todo";
          // }

          console.log(list);
          return { ...item, isDone: newIsDone };
        } else {
          // No changes
          return item;
        }
      })
    );

    console.log(list);
  }

  function deleteCrossedOout() {
    setList(list.filter((item) => (item.isDone ? null : item)));
  }

  return (
    <div className="container">
      <Heading title="To Do List" />

      <Form
        handleChange={handleChange}
        addItem={addItem}
        changeStatus={changeStatus}
        value={inputText}
        list={list}
        key={list.id}
        id={list.id}
      />

      <div className="bottom">
        <Button
          style="line-through"
          function={deleteCrossedOout}
          text="Delete"
        />

        <Button style="none" function={deleteAll} text="Delete All" />
      </div>
    </div>
  );
}

export default App;
