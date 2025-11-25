// src/components/StudentForm.jsx
export default function StudentForm({
  mode = "create",          // "create" atau "edit"
  formData,
  onChange,
  onSubmit,
  onCancel,
  submitting,
}) {
  const title = mode === "create" ? "Tambah Siswa" : "Edit Siswa";

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-lg p-6">
        <h2 className="text-xl font-semibold mb-4 text-slate-700">{title}</h2>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
          className="space-y-3"
        >
          {/* Kode Siswa */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Kode Siswa
            </label>
            <input
              type="text"
              value={formData.kode_siswa}
              onChange={(e) => onChange("kode_siswa", e.target.value)}
              className="w-full border rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="ex: S001"
              required
              disabled={mode === "edit"} // kode_siswa tidak boleh diubah saat edit
            />
          </div>

          {/* Nama Siswa */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Nama Siswa
            </label>
            <input
              type="text"
              value={formData.nama_siswa}
              onChange={(e) => onChange("nama_siswa", e.target.value)}
              className="w-full border rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Nama lengkap"
              required
            />
          </div>

          {/* Alamat */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Alamat
            </label>
            <textarea
              value={formData.alamat_siswa}
              onChange={(e) => onChange("alamat_siswa", e.target.value)}
              className="w-full border rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
              rows={2}
              placeholder="Alamat siswa"
              required
            />
          </div>

          {/* Tanggal Lahir */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Tanggal Lahir
            </label>
            <input
              type="date"
              value={formData.tgl_lahir}
              onChange={(e) => onChange("tgl_lahir", e.target.value)}
              className="w-full border rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
          </div>

          {/* Jurusan */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Jurusan
            </label>
            <input
              type="text"
              value={formData.jurusan}
              onChange={(e) => onChange("jurusan", e.target.value)}
              className="w-full border rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="ex: RPL, TKJ, SI"
              required
            />
          </div>

          {/* Tombol aksi */}
          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 text-sm rounded-md border border-slate-300 text-slate-600 hover:bg-slate-50"
              disabled={submitting}
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm rounded-md bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-60"
              disabled={submitting}
            >
              {submitting
                ? "Menyimpan..."
                : mode === "create"
                ? "Simpan"
                : "Update"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
