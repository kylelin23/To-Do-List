"use client";
import { useState } from 'react';
import styles from './home.module.css'

export default function Home() {

  const [userInput, setUserInput] = useState("");
  const [tasks, setTasks] = useState([
    {
      id: 0,
      name: 'Clean bed'
    },
    {
      id: 1,
      name: 'Wash dishes'
    },
    {
      id: 2,
      name: 'Clean bathroom'
    },
    {
      id: 3,
      name: 'LeetCode'
    },
    {
      id: 4,
      name: 'Apply to jobs'
    },
  ]);
  const [editIndex, setEditIndex] = useState(null);



  function handleTaskButton() {
    if(userInput == ""){
      return;
    }
    tasks.push({
      id: Math.random(),
      name: userInput,
    })
    setTasks(tasks);
    setUserInput("");
    return;
  }

  function handleDeleteTask(id) {
    setTasks(tasks.filter((task) => task.id != id));
  }

  return (
    <div className = {styles.container}>
      <div className = {styles.contentContainer}>
        <h1 className = {styles.title}>To Do List</h1>
        <div className = {styles.author}>Made by Kyle Lin</div>
        <div className = {styles.taskContainer}>
          {tasks.map((task) => (
            <div key = {task.id} style = {{display: 'flex', marginTop: 30, alignItems: 'center', justifyContent: 'space-between', gap: 100}}>
              <div className = {styles.task}>
                - {task.name}
              </div>
              <button onClick = {() => handleDeleteTask(task.id)} className = {styles.addTaskButton} style = {{backgroundColor: 'darkred'}}>
                Delete Task
              </button>
            </div>
          ))}
        </div>
      </div>
      <input
        className = {styles.input}
        value = {userInput}
        onChange = {(e) => setUserInput(e.target.value)}
        placeholder = "Ex: Wash dishes"
      >
      </input>

      <button className = {styles.addTaskButton} onClick = {handleTaskButton}>
        Add Task
      </button>
    </div>
  );
}
