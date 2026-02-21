import plus from "/src/assets/Images/icon-plus.svg";

export default function InvoiceHeader() {
  return (
    <div className="flex justify-between items-center gap-10 w-[730px]">
      <div className="">
        <h1>Invoices</h1>
        <p>There are 7 total invoices</p>
      </div>
      <form action="">
        <div>
          <select name="" id="">
            <option value="">Filter by Status</option>
            Filter by status
          </select>
        </div>
        <div className="w-36 h-12 bg-(--purple1) rounded-3xl flex items-center p-2 gap-3">
          <div className="h-8 w-8 bg-white rounded-full flex items-center justify-center">
            <img className="h-2.5 w-2.5" src={plus} alt="" />
          </div>
          <h3 className="text-sm text-white font-bold">New Invoice</h3>
        </div>
      </form>
    </div>
  );
}
