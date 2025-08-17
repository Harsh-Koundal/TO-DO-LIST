import { faTasks } from "@fortawesome/free-solid-svg-icons";
import React from "react";
import { useState } from "react";

function ToDoList(){
    const [task , setTasks] = useState(["EAtBreakfast" , "take shower","walkkk the dog"]);
    const [newTask , setNewTask] = useState("")

    function inputChange(e){
           setNewTask(e.target.value);
    }
    function addTask(e){
            if(newTask.trim() !== ""){
                setTasks(t=>[...t,newTask])
            setNewTask("")
            }
    }
    function deleteTask(i){
          const updateTasks = task.filter((e,index)=> index !==i)
          setTasks(updateTasks);
    }
    function moveTaskUp(i){
          if(i>0){
            const updateTasks = [...task];
            [updateTasks[i] , updateTasks[i-1]] = [updateTasks[i-1],updateTasks[i]];
            setTasks(updateTasks);
          }
    }
    function moveTaskDown(i){
          if(i<task.length-1){
            const updateTasks = [...task];
            [updateTasks[i] , updateTasks[i+1]] = [updateTasks[i+1],updateTasks[i]];
            setTasks(updateTasks);
          }
    }

    return (
        <div className="to-do-list">
            <h1>To-Do-List</h1>
            <div className="header">
                <input type="text" placeholder="Enter a task.." value={newTask} onChange={inputChange}/>
                <button className="add-button" onClick={addTask}>Add</button>
            </div>
            <ol>
                {task.map((task , i)=>
                        <li key={i}><span className="text">{task}</span>
                        <button className="delete-button" onClick={()=>deleteTask(i)}>Delete</button>
                        <button className="move-up-button" onClick={()=>moveTaskUp(i)}>UP</button>
                        <button className="move-down-button" onClick={()=>moveTaskDown(i)}>Down</button></li>
                )}
            </ol>
        </div>
    )
}
export default ToDoList