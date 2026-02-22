import logo from "/src/assets/Images/logo.svg";
import moon from "/src/assets/Images/icon-moon.svg";
import avatar from "/src/assets/Images/image-avatar.jpg";

export default function Sidebar() {
  return (
    <div className="h-full bg-(--dark-blueberry) rounded-r-3xl flex flex-col justify-between text-white w-full">
      <div className="relative w-full bg-(--purple1) h-28 rounded-r-3xl overflow-hidden ">
        <div className="h-1/2"></div>
        <div className="absolute logo top-1/3 right-1/3 ">
          <img className="h-10 w-10" src={logo} alt="" />
        </div>
        <div className="bg-(--purple2) h-1/2 rounded-tl-3xl"></div>
      </div>
      <div className="flex flex-col justify-center items-center">
        <div className="p-5 pb-8 w-full flex items-center justify-center">
          <img className="h-5 w-5 hover:cursor-pointer" src={moon} alt="" />
        </div>

        <div className="p-5 pt-8 border-t-2 border-(--cloudy-white)/10 w-full flex items-center justify-center">
          <img className="h-10 w-10 rounded-full" src={avatar} alt="" />
        </div>
      </div>
    </div>
  );
}
