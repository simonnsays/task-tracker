import { useState,  } from "react"

function Modal({ setShowModal, addTask }) {
  const [text, setText] = useState('')

  return (
    <div className='modal' onClick={(e) => e.stopPropagation()}>
      <div className='close-btn' onClick={() => setShowModal(false)}>╳</div>
      <h2>Task:</h2>
      <textarea className='editable' onChange={(e) => setText(e.target.value)} rows={3} />
      <button className='create-btn' onClick={() =>addTask(text)}>Create</button>
    </div>
  )
}

export default Modal