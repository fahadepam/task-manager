import Button from "../../../../components/button/Button.jsx";
import {useState} from "react";
import TaskForm from "../task-form/TaskForm.jsx";

export const TitleBar = () => {
  const [showModal, setShowModal] = useState(false);

  const toggleModal = () => {
    setShowModal(!showModal);
  }

  return (
    <>
      <div style={{ alignItems: 'center', justifyContent: 'space-between', display: 'flex' }}>
        <h2>Task Management</h2>
        <Button onClick={toggleModal}>Add Task +</Button>
      </div>

      <TaskForm onClose={toggleModal} isOpen={showModal}/>
    </>
  )
}