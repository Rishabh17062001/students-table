import { useEffect } from "react";

export default function Toast({ message, type = "success", onClose, timeout = 3000 }) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(onClose, timeout);
    return () => clearTimeout(t);
  }, [message, onClose, timeout]);

  if (!message) return null;

  const bg = type === "error" ? "bg-red-600" : "bg-green-600";

  return (
    <div className={`fixed top-4 right-4 z-50 ${bg} text-white px-4 py-2 rounded shadow`}>
      {message}
    </div>
  );
}