// import { useEffect, useState } from "react";
// import api from "./api/axiosInstance";

// export default function App() {
//   const [students, setStudents] = useState([]);

//   async function loadStudents() {
//     const res = await api.get("/students");
//     setStudents(res.data);
//   }

//   async function deleteStudent(kode) {
//     if (!confirm("Yakin hapus data?")) return;

//     await api.delete(`/students/${kode}`);
//     setStudents((prev) => prev.filter((s) => s.kode_siswa !== kode));
//   }

//   useEffect(() => {
//     loadStudents();
//   }, []);

//   return (
//     <div className="min-h-screen bg-slate-100 p-6">
//       <div className="mx-auto max-w-4xl bg-white shadow p-6 rounded-xl">
//         <h1 className="text-2xl font-bold mb-4 text-slate-700">Data Siswa</h1>

//         <button
//           onClick={loadStudents}
//           className="mb-4 px-4 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700"
//         >
//           Refresh
//         </button>

//         <div className="overflow-x-auto">
//           <table className="w-full border text-sm">
//             <thead className="bg-slate-100">
//               <tr>
//                 <th className="border p-2">Kode</th>
//                 <th className="border p-2">Nama</th>
//                 <th className="border p-2">Alamat</th>
//                 <th className="border p-2">Tgl Lahir</th>
//                 <th className="border p-2">Jurusan</th>
//                 <th className="border p-2">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {students.map((row) => (
//                 <tr key={row.id} className="hover:bg-slate-50">
//                   <td className="border p-2">{row.kode_siswa}</td>
//                   <td className="border p-2">{row.nama_siswa}</td>
//                   <td className="border p-2">{row.alamat_siswa}</td>
//                   <td className="border p-2">
//                     {new Date(row.tgl_lahir).toLocaleDateString("id-ID")}
//                   </td>
//                   <td className="border p-2">{row.jurusan}</td>
//                   <td className="border p-2 text-center">
//                     <button
//                       onClick={() => deleteStudent(row.kode_siswa)}
//                       className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
//                     >
//                       Hapus
//                     </button>
//                   </td>
//                 </tr>
//               ))}

//               {students.length === 0 && (
//                 <tr>
//                   <td
//                     colSpan="6"
//                     className="border p-4 text-center text-slate-500"
//                   >
//                     Tidak ada data siswa
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//         <p className="mt-4 text-xs text-slate-400">
//           React + Vite + Tailwind v4 · Backend: Express + Prisma 6
//         </p>
//       </div>
//     </div>
//   );
// }


// src/App.jsx
import { useEffect, useState } from "react";
import api from "./api/axiosInstance";
import StudentForm from "./components/StudentForm";

const emptyForm = {
  kode_siswa: "",
  nama_siswa: "",
  alamat_siswa: "",
  tgl_lahir: "",
  jurusan: "",
};

function formatDateForInput(isoString) {
  if (!isoString) return "";
  const d = new Date(isoString);
  // format YYYY-MM-DD
  return d.toISOString().split("T")[0];
}

export default function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState("create"); // "create" | "edit"
  const [formData, setFormData] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  // ambil data awal
  async function loadStudents() {
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await api.get("/students");
      setStudents(res.data);
    } catch (err) {
      console.error(err);
      setErrorMsg("Gagal mengambil data siswa");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  // hapus
  async function handleDelete(kode) {
    if (!confirm(`Yakin ingin menghapus siswa dengan kode ${kode}?`)) return;
    try {
      await api.delete(`/students/${kode}`);
      setStudents((prev) => prev.filter((s) => s.kode_siswa !== kode));
    } catch (err) {
      console.error(err);
      alert("Gagal menghapus data");
    }
  }

  // buka form tambah
  function openCreateForm() {
    setFormMode("create");
    setFormData(emptyForm);
    setIsFormOpen(true);
  }

  // buka form edit
  function openEditForm(student) {
    setFormMode("edit");
    setFormData({
      kode_siswa: student.kode_siswa,
      nama_siswa: student.nama_siswa,
      alamat_siswa: student.alamat_siswa,
      tgl_lahir: formatDateForInput(student.tgl_lahir),
      jurusan: student.jurusan,
    });
    setIsFormOpen(true);
  }

  // ubah field di form
  function handleFormChange(field, value) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  // submit form (tambah/edit)
  async function handleFormSubmit() {
    setSubmitting(true);
    try {
      if (formMode === "create") {
        const res = await api.post("/students", {
          ...formData,
          // tgl_lahir sudah format "YYYY-MM-DD"
        });
        // tambah ke state
        setStudents((prev) => [...prev, res.data]);
      } else {
        // edit
        const res = await api.put(`/students/${formData.kode_siswa}`, {
          nama_siswa: formData.nama_siswa,
          alamat_siswa: formData.alamat_siswa,
          tgl_lahir: formData.tgl_lahir,
          jurusan: formData.jurusan,
        });
        // update di state
        setStudents((prev) =>
          prev.map((s) =>
            s.kode_siswa === formData.kode_siswa ? res.data : s
          )
        );
      }

      setIsFormOpen(false);
      setFormData(emptyForm);
    } catch (err) {
      console.error(err);
      alert("Gagal menyimpan data siswa");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-5xl bg-white shadow p-6 rounded-xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-semibold text-slate-800">
            Data Siswa
          </h1>

          <div className="flex gap-2">
            <button
              onClick={loadStudents}
              className="px-3 py-2 text-sm rounded-md border border-slate-300 text-slate-700 hover:bg-slate-50"
            >
              Refresh
            </button>
            <button
              onClick={openCreateForm}
              className="px-4 py-2 text-sm rounded-md bg-emerald-600 text-white hover:bg-emerald-700"
            >
              + Tambah Siswa
            </button>
          </div>
        </div>

        {loading && (
          <p className="text-sm text-slate-500 mb-2">Memuat data...</p>
        )}

        {errorMsg && (
          <div className="mb-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2">
            {errorMsg}
          </div>
        )}

        {/* Tabel */}
        <div className="overflow-x-auto">
          <table className="w-full border text-sm">
            <thead className="bg-slate-100">
              <tr>
                <th className="border p-2 text-left">Kode</th>
                <th className="border p-2 text-left">Nama</th>
                <th className="border p-2 text-left">Alamat</th>
                <th className="border p-2 text-left">Tgl Lahir</th>
                <th className="border p-2 text-left">Jurusan</th>
                <th className="border p-2 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 && !loading ? (
                <tr>
                  <td
                    colSpan="6"
                    className="border p-4 text-center text-slate-500"
                  >
                    Belum ada data siswa
                  </td>
                </tr>
              ) : (
                students.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50">
                    <td className="border p-2">{s.kode_siswa}</td>
                    <td className="border p-2">{s.nama_siswa}</td>
                    <td className="border p-2">{s.alamat_siswa}</td>
                    <td className="border p-2">
                      {new Date(s.tgl_lahir).toLocaleDateString("id-ID")}
                    </td>
                    <td className="border p-2">{s.jurusan}</td>
                    <td className="border p-2 text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => openEditForm(s)}
                          className="px-3 py-1 text-xs rounded-md bg-sky-500 text-white hover:bg-sky-600"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(s.kode_siswa)}
                          className="px-3 py-1 text-xs rounded-md bg-red-500 text-white hover:bg-red-600"
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs text-slate-400">
          React + Vite + Tailwind v4 · Backend: Express + Prisma 6 + MySQL
        </p>
      </div>

      {/* Modal Form Tambah/Edit */}
      {isFormOpen && (
        <StudentForm
          mode={formMode}
          formData={formData}
          onChange={handleFormChange}
          onSubmit={handleFormSubmit}
          onCancel={() => {
            setIsFormOpen(false);
            setFormData(emptyForm);
          }}
          submitting={submitting}
        />
      )}
    </div>
  );
}
