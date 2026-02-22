import Sidebar from "./Components/Sidebar";
import InvoiceHeader from "./Components/InvoiceHeader";
import InvoiceContainer from "./Components/InvoiceContainer";
import Invoice from "./Components/Invoice";

function App() {
  /*
   *States
   ? No Invoices
   ? Invoice Details
  */
  return (
    <div className="global-container h-full grid grid-cols-[6.5rem_auto] font-display ">
      <Sidebar></Sidebar>
      <section className="border-2 pt-30 main-dashboard flex flex-col items-center justify-start gap-12">
        <InvoiceHeader></InvoiceHeader>
        <InvoiceContainer>
          <Invoice></Invoice>
          <Invoice></Invoice>
          <Invoice></Invoice>
        </InvoiceContainer>
      </section>
    </div>
  );
}

export default App;
