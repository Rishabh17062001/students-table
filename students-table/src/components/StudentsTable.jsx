import { useEffect, useState } from "react";
import AddStudentModal from "./AddStudentModal";
import EditStudentModal from "./EditStudentModal";
import DeleteConfirmModal from "./DeleteConfirmModal";
import ExcelDownloadButton from "./ExcelDownloadButton";
import Toast from "./Toast";
import { mockStudents } from "../lib/mockData";

export default function StudentsTable() {
  const [students, setStudents] = useState(mockStudents);
  const [loading, setLoading] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast] = useState({ message: "", type: "success" });

  function simulate(ms = 400) {
    return new Promise((r) => setTimeout(r, ms));
  }

  async function addStudent(student) {
    setLoading(true);
    await simulate(400);
    setStudents((prev) => [...prev, { id: Date.now(), ...student }]);
    setLoading(false);
    setToast({ message: "Student added successfully", type: "success" });
  }

  async function updateStudent(updated) {
    setLoading(true);
    await simulate(400);
    setStudents((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
    setLoading(false);
    setToast({ message: "Student updated successfully", type: "success" });
  }

  async function deleteStudent(id) {
    setLoading(true);
    await simulate(400);
    setStudents((prev) => prev.filter((s) => s.id !== id));
    setLoading(false);
    setToast({ message: "Student deleted successfully", type: "success" });
  }

  function openEdit(student) {
    setEditItem(student);
  }

  function closeEdit() {
    setEditItem(null);
  }

  function confirmDelete(id) {
    const target = students.find((s) => s.id === id);
    setDeleteTarget(target);
  }

  function closeDelete() {
    setDeleteTarget(null);
  }

  function onDeleteConfirm() {
    if (deleteTarget) {
      deleteStudent(deleteTarget.id);
      closeDelete();
    }
  }

  const rowsForExcel = students;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Students Management</h1>
        <div className="flex gap-3">
          <ExcelDownloadButton rows={rowsForExcel} />
          <button 
            onClick={() => setShowAdd(true)} 
            className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-700 transition-colors"
          >
            + Add Student
          </button>
        </div>
      </div>

      {loading && (
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-blue-800">
          Loading...
        </div>
      )}

      <div className="bg-white shadow-xl rounded-xl overflow-hidden border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gradient-to-r from-blue-600 to-blue-700">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Name</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Email</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Age</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {students.map((student) => (
              <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {student.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {student.email}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {student.age}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button 
                    onClick={() => openEdit(student)}
                    className="mr-3 px-3 py-1 text-blue-600 border border-blue-300 rounded-md hover:bg-blue-50 transition-colors"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => confirmDelete(student.id)}
                    className="px-3 py-1 text-red-600 border border-red-300 rounded-md hover:bg-red-50 transition-colors"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {students.length === 0 && !loading && (
              <tr>
                <td colSpan="4" className="px-6 py-12 text-center text-gray-500">
                  <div className="text-lg">No students found</div>
                  <div className="mt-2">Add your first student using the button above</div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <AddStudentModal open={showAdd} onClose={() => setShowAdd(false)} onSave={addStudent} />
      <EditStudentModal open={!!editItem} student={editItem} onClose={closeEdit} onSave={updateStudent} />
      <DeleteConfirmModal 
        open={!!deleteTarget} 
        name={deleteTarget?.name} 
        onCancel={closeDelete} 
        onConfirm={onDeleteConfirm} 
      />
      <Toast message={toast.message} type={toast.type} onClose={() => setToast({ message: "", type: "success" })} />
    </div>
  );
}