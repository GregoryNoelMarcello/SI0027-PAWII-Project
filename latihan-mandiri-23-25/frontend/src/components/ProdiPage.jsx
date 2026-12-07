import { useEffect, useState } from "react";
import api from "../api/axiosInstance";
import LoginForm from "./LoginForm";
import ProdiForm from "./ProdiForm";
import ProdiList from "./ProdiList";

function ProdiPage() {
  const [prodi, setProdi] = useState([]);
  const [prodiDiedit, setProdiDiedit] = useState(null);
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

  async function handleSave(data) {
    try {
      if (prodiDiedit) {
        const res = await api.put(`/prodi/${prodiDiedit._id}`, data);
        setProdi((prev) =>
          prev.map((item) => (item._id === prodiDiedit._id ? res.data : item))
        );
      } else {
        const res = await api.post("/prodi", data);
        setProdi((prev) => [...prev, res.data]);
      }
      setProdiDiedit(null);
    } catch {
      alert("Gagal menyimpan program studi");
    }
  }

  async function handleDelete(item) {
    if (!window.confirm(`Hapus program studi ${item.nama}?`)) return;
    try {
      await api.delete(`/prodi/${item._id}`);
      setProdi((prev) => prev.filter((prodiItem) => prodiItem._id !== item._id));
      if (prodiDiedit?._id === item._id) setProdiDiedit(null);
    } catch {
      alert("Gagal menghapus program studi");
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setProdiDiedit(null);
  }

  return (
    <>
      {isLoggedIn ? (
        <>
          <ProdiForm
            key={prodiDiedit?._id ?? "tambah"}
            prodiDiedit={prodiDiedit}
            onSimpan={handleSave}
            onBatalEdit={() => setProdiDiedit(null)}
          />
          <button className="logout-button" type="button" onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <LoginForm onLoginBerhasil={() => setIsLoggedIn(true)} />
      )}

      {loading && <p>Memuat...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <ProdiList
          prodi={prodi}
          isLoggedIn={isLoggedIn}
          onEdit={setProdiDiedit}
          onDelete={handleDelete}
        />
      )}
    </>
  );
}

export default ProdiPage;
