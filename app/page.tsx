"use client";
import { useEffect, useState } from 'react';
import { Task } from '@/app/lib/types';
import styles from './home.module.css'

export default function Home() {

  const [userInput, setUserInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    async function loadTasks() {
      const res = await fetch(`/api/tasks`);
      const data = await res.json();
      setTasks(data.tasks);
      setLoading(false);
    }
    loadTasks();
  }, [])

  async function handleTaskButton() {
    if(userInput == ""){
      return;
    }
    const res = await fetch(`/api/tasks/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({name: userInput})
    })

    const newTask = await res.json();
    setTasks([...tasks, newTask]);
    setUserInput("");
  }

  async function handleDeleteTask(id: string) {
    await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
    setTasks(tasks.filter((task) => task._id != id));
  }

  if(loading){
    return(
      <div className = {styles.container}>
        Loading tasks ...
      </div>
    )
  }

  return (
    <div className = {styles.container}>
      <div className = {styles.contentContainer}>
        <h1 className = {styles.title}>To Do List</h1>
        <div className = {styles.author}>Made by Kyle Lin</div>
        <div className = {styles.taskContainer}>
          {tasks.map((task) => (
            <div key = {task._id} style = {{display: 'flex', marginTop: 30, alignItems: 'center', justifyContent: 'space-between', gap: 100}}>
              <div className = {styles.task}>
                - {task.name}
              </div>
              <button onClick = {() => handleDeleteTask(task._id)} className = {styles.addTaskButton} style = {{backgroundColor: 'darkred'}}>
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
