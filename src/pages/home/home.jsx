import { TaskList } from "./task-list/TaskList.jsx";
import {Header} from "./header/header.jsx";

export const Home = () => {

  return (
    <div>
      <Header />
      <TaskList />
    </div>
  )
}