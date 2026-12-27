import {Taskmaster} from "../TaskMaster/Index";
import profile from "../../assets/Profile.png";

function Header() {
  return (
    <>
      <div className="h-16.25 flex justify-between items-center px-10 py-5.25 border-b border-solid border-[#E5E8EB]">
        <div>
          <Taskmaster />
        </div>
        <div className="flex  gap-8">
          <div className="py-2.5">
            <p className="font-inter text-sm font-medium ">My Tasks</p>
          </div>
          <img
            src={profile}
            alt="Pofile Image"
            className="w-10 h-10 rounded-full"
          />
        </div>
      </div>
    </>
  );
}

export default Header;
