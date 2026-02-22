export default function Invoice() {
  //Static for now

  return (
    <div className="w-full bg-white flex justify-between py-4 px-4 rounded-lg shadow-md/10 ">
      <div className="flex items-center gap-6">
        <p className="heading-S">
          <span className="text-(--stormy-sky)">#</span>RT3080
        </p>
        <p className="text-(--stormy-sky)">Due 19 Aug 2021</p>
        <p className="text-(--stormy-sky)">Jensen Huang</p>
      </div>
      <div className="flex items-center gap-4 ">
        <p className="heading-S">
          <span>$</span> 1,800.90
        </p>
        <button className="w-28 h-10 rounded-md flex items-center justify-center gap-3 bg-green-200">
          {/* Going to have a state later (Paid,Pending,Draft) */}
          <div className="h-2 w-2 bg-green-400 rounded-full"></div>
          Paid
        </button>
      </div>
    </div>
  );
}
