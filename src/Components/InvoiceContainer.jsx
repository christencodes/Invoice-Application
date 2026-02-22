export default function InvoiceContainer({ children }) {
  return (
    <div className="flex flex-col gap-3 items-center justify-center h-content  w-182.5">
      {/* Invoice Items Go Here */}
      {children}
    </div>
  );
}
