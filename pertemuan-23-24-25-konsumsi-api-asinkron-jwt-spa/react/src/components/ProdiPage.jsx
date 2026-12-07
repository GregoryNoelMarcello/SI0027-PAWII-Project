import { useEffect, useState } from "react";
import api from "../api/axiosInstance";
import LoginForm from "./LoginForm";

function ProdiPage() {
  const [prodi, setProdi] = useState([]);
  const [nama, setNama] = useState("");
  const [jenjang, setJenjang] = useState("S1");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  useEffect(() => {
    api
      .get("/prodi")
      .then((res) => setProdi(res.data))
      .catch(() => setError("Gagal memuat data program studi"))
      .finally(() => setLoading(false));
  }, []);

  function resetForm() {
    setEditingId(null);
    setNama("");
    setJenjang("S1");
  }

  async function submitProdi(e) {
    e.preventDefault();
    if (!nama.trim()) return;

    try {
      if (editingId) {
        const res = await api.put(`/prodi/${editingId}`, { nama: nama.trim(), jenjang });
        setProdi((prev) => prev.map((item) => (item._id === editingId ? res.data : item)));
      } else {
        const res = await api.post("/prodi", { nama: nama.trim(), jenjang });
        setProdi((prev) => [...prev, res.data]);
      }
      resetForm();
    } catch {
      alert("Gagal menyimpan program studi (pastikan Anda sudah login)");
    }
  }

  function startEdit(item) {
    setEditingId(item._id);
    setNama(item.nama);
    setJenjang(item.jenjang || "S1");
  }

  async function handleDelete(id) {
    if (!window.confirm("Hapus program studi ini?")) return;
    try {
      await api.delete(`/prodi/${id}`);
      setProdi((prev) => prev.filter((item) => item._id !== id));
      if (editingId === id) resetForm();
    } catch {
      alert("Gagal menghapus program studi");
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  }

  return (
    <>
      {isLoggedIn ? (
        <>
          <form className="prodi-form" onSubmit={submitProdi}>
            <input value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama Program Studi" />
            <select value={jenjang} onChange={(e) => setJenjang(e.target.value)}>
              <option value="D3">D3</option>
              <option value="D4">D4</option>
              <option value="S1">S1</option>
              <option value="S2">S2</option>
            </select>
            <button type="submit">{editingId ? "Simpan" : "Tambah"}</button>
            {editingId && (
              <button type="button" className="secondary-button" onClick={resetForm}>Batal</button>
            )}
          </form>
          <button className="logout-button" type="button" onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <LoginForm onLoginBerhasil={() => setIsLoggedIn(true)} />
      )}

      {loading && <p>Memuat...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <div className="prodi-list">
          {prodi.length === 0 ? (
            <p className="empty">Belum ada program studi.</p>
          ) : prodi.map((item) => (
            <div className="card" key={item._id}>
              <h3>{item.nama}</h3>
              <p>Jenjang: {item.jenjang || "S1"}</p>
              {isLoggedIn && (
                <div className="prodi-actions">
                  <button type="button" onClick={() => startEdit(item)}>Edit</button>
                  <button type="button" className="danger-button" onClick={() => handleDelete(item._id)}>Hapus</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default ProdiPage;
