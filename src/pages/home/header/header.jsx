import {TaskCounter} from "./task-counter/TaskCounter.jsx";
import {TitleBar} from "./title-bar/title-bar.jsx";

export const Header = () => {
  return (
    <>
      <TitleBar />

      <TaskCounter />
    </>
  )
}