import TaskMasterIcon from "../../assets/TaskMasterIcon.svg";

export function Taskmaster() {
  return (
    <div className=" w-33 h-5.5 flex justify-between items-center">
      <img src={TaskMasterIcon} alt="TaskMasterIcon" className="w-4 h-4" />
      <h1 className="font-bold font-inter text-lg leading-5.75">TaskMaster</h1>
    </div>
  );
}
