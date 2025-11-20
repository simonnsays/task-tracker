function Task({ task, toggleTask, removeTask }) {
  return (
    <div id={task.id} className={`task ${task.completed ? 'completed': ''}`} onClick={() => toggleTask(task.id)}>
      {task.description}
      <div className='delete' onClick={(e) =>{ e.stopPropagation(); removeTask(task.id) }}>—</div>
    </div> 
  )
}

export default Task