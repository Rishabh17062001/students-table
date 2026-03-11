import { downloadExcel } from "../lib/excel";

export default function ExcelDownloadButton({ rows }) {
  function handleDownload() {
    downloadExcel(rows);
  }

  return (
    <button 
      onClick={handleDownload}
      className="px-4 py-2 bg-green-600 text-white font-medium rounded-lg shadow hover:bg-green-700 transition-colors flex items-center gap-2"
    >
      📊 Download Excel
    </button>
  );
}