import { useState, useRef } from 'react'
import './App.css'
import Task from './components/Task'
import Modal from './components/Modal';

export default function App() {
  const [showModal, setShowModal] = useState(true);
  const [tasks, setTasks] = useState([])

  const toggleTask = (id) => {
    setTasks(prev => 
      prev.map(
        task => task.id === id ? {...task, completed: !task.completed}: task
    ))
  }

  const addTask = (description) => {
    const newTask = {
      id: crypto.randomUUID(),
      description: description,
      completed: false
    }

    if (!description.trim()) {
      window.alert("Empty task")
      return
    }; 

    setTasks(prev => [...prev, newTask])   
    setShowModal(false)
  }
  
  const removeTask = (id) => {
    setTasks(prev => 
      prev.filter(task => task.id !== id))
  }

  return (
    <>
      <div className='main-container'>
        <header>
          <h2>Task App</h2>
          <button className='new-task-btn' onClick={() => setShowModal(true)}>New Task</button>
        </header>
        <main>
          <div className='tasks-container'>
            {
              tasks.map((task) => (
                <Task key={task.id} task={task} toggleTask={toggleTask} removeTask={removeTask} />
              ))
            }
          </div>
        </main>
      </div>

      {showModal && (
        <div id='backdrop' className='modal-backdrop' onClick={() => setShowModal(false)}>
          <Modal setShowModal={setShowModal} addTask={addTask}/>
        </div>
      )}
      
    </>
  );
}
