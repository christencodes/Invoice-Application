import Sidebar from "./Components/Sidebar";
import InvoiceHeader from "./Components/InvoiceHeader";

function App() {
  return (
    <div className="global-container h-full grid grid-cols-[6.5rem_auto] ">
      <Sidebar></Sidebar>
      <section className="main-dashboard flex flex-col items-center justify-center">
        <InvoiceHeader></InvoiceHeader>
      </section>
    </div>
  );
}

export default App;
