import { useEffect, useState } from "react";

function App() {

  const [activelist, setactivelist] = useState(false)
  const [adder, setadder] = useState([])
  const [name, setName] = useState([])
  const [refersh, setRefresh] = useState();

  function addList() {
    adder.push(name)
    setadder(adder)

    setRefresh(d => !d)
  }

  return (
    <>
      <button className="todo-btn" onClick={() => setactivelist(true)} >ToDoList</button>

      {

        activelist ? <div className="List-div" >
          <input className="input" onChange={(e) => setName(e.target.value)} placeholder="Enter the rountine" />
          <button className="btn" onClick={() => addList()}>Add</button>
        </div> : <></>
      }
      <div className={adder.length ? "a" : ""} >      {
        adder.map((item, index) => {
          return (


            <li className="b" key={index}>{item}</li>

          )
        })
      } </div>

    </>

  );
}

export default App;
