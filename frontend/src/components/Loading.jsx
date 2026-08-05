import { FiLoader } from "react-icons/fi";

function Loading({ label = "Loading" }) {
  return (
    <div className="flex min-h-40 items-center justify-center gap-3 text-sm font-medium text-slate-500">
      <FiLoader className="h-5 w-5 animate-spin text-sky-600" />
      {label}
    </div>
  );
}

export default Loading;
