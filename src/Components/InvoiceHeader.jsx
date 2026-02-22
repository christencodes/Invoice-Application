import plus from "/src/assets/Images/icon-plus.svg";
import arrowDown from "/src/assets/Images/icon-arrow-down.svg";
import check from "/src/assets/Images/icon-check.svg";
import { useState } from "react";

export default function InvoiceHeader() {
  function dropDownHandler() {
    setDropDown(!dropDown);
    console.log(dropDown);
  }

  const [dropDown, setDropDown] = useState(false);

  return (
    <div className="flex justify-between items-center gap-10 w-182.5 p-1">
      <div className=" flex flex-col gap-2">
        <h1 className="heading-L">Invoices</h1>
        <p className="heading-S font-semibold! text-(--stormy-sky)">
          There are 7 total invoices
        </p>
      </div>
      <form className="flex items-center gap-8" action="">
        <div className="relative flex items-center justify-center gap-4">
          <h3
            onClick={dropDownHandler}
            className="cursor-pointer select-none heading-S "
          >
            Filter by Status
          </h3>
          <img
            src={arrowDown}
            className={`${dropDown ? "rotate-180" : undefined} transition-all duration-300`}
            alt=""
          />
          <div
            className={`${dropDown ? "opacity-100" : "opacity-0"} dropdown absolute w-48 h-32 border-(--stormy-sky) rounded-lg border top-11 bg-white p-7 flex items-center justify-start shadow-2xl transition-all duration-300`}
          >
            <ul className="flex flex-col justify-around items-start gap-2">
              <div className="flex  items-center gap-3">
                <input
                  className="appearance-none w-4 h-4 border-2 border-(--purple1) bg-(--purple2)/50 rounded cursor-pointer"
                  type="checkbox"
                />
                <label htmlFor="">Draft</label>
              </div>
              <div className="flex  items-center gap-3">
                <input
                  className="appearance-none w-4 h-4 border-2 border-(--purple1) bg-(--purple2)/50 rounded cursor-pointer"
                  type="checkbox"
                />
                <label htmlFor="">Pending</label>
              </div>
              <div className="flex  items-center gap-3">
                <input
                  className="appearance-none w-4 h-4 border-2 border-(--purple1) bg-(--purple2)/50 rounded cursor-pointer"
                  type="checkbox"
                />
                <label htmlFor="">Paid</label>
              </div>
            </ul>
          </div>
        </div>
        <div className="w-36 h-12 bg-(--purple1) rounded-3xl flex items-center p-2 gap-3 hover:cursor-pointer hover:bg-(--purple2) transition duration-300">
          <div className="h-8 w-8 bg-white rounded-full flex items-center justify-center">
            <img className="h-2.5 w-2.5" src={plus} alt="" />
          </div>
          <h3 className="text-sm text-white font-bold">New Invoice</h3>
        </div>
      </form>
    </div>
  );
}
