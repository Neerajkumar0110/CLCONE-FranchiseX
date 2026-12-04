export default function Field({ label, required, full, children }) {
  return (
    <label className={`fld${full ? " full" : ""}`}>
      <span>
        {label}
        {required && " *"}
      </span>
      {children}
    </label>
  );
}
