// Mini Project - Pertemuan 23-24-25: Konsumsi API sungguhan (Axios) & Autentikasi JWT
// Component tree (sudah lengkap dari Pertemuan 17-22): App (state) -> PageHeader, LoginForm|MahasiswaForm, SearchBar, MahasiswaList -> MahasiswaCard
// Routing ("/" & "/tentang") sudah lengkap.

import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import api from "./api/axiosInstance";
import PageHeader from "./components/PageHeader";
import SearchBar from "./components/SearchBar";
import MahasiswaForm from "./components/MahasiswaForm";
import MahasiswaList from "./components/MahasiswaList";
import LoginForm from "./components/LoginForm";
import Tentang from "./components/Tentang";
import ProdiPage from "./components/ProdiPage";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const SESSION_EXPIRED_MESSAGE = "Sesi login berakhir. Silakan login kembali.";

function getApiErrorMessage(error, fallback) {
  if (error.response?.status === 401) return SESSION_EXPIRED_MESSAGE;
  return error.response?.data?.message || fallback;
}

function DaftarMahasiswaPage() {
  const [mahasiswa, setMahasiswa] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [requestError, setRequestError] = useState("");
  const [keyword, setKeyword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [mahasiswaDiedit, setMahasiswaDiedit] = useState(null);
  const [reloadMahasiswa, setReloadMahasiswa] = useState(0);

  useEffect(() => {
    api
      .get("/mahasiswa")
      .then((res) => setMahasiswa(res.data.data))
      .catch((requestError) => {
        if (requestError.response?.status === 401) {
          localStorage.removeItem("token");
          setIsLoggedIn(false);
          setMahasiswaDiedit(null);
        }
        setError(getApiErrorMessage(requestError, "Gagal memuat data mahasiswa"));
      })
      .finally(() => setLoading(false));
  }, [reloadMahasiswa]);

  async function handleTambah(mahasiswaBaru) {
    setRequestError("");
    try {
      const res = await api.post("/mahasiswa", mahasiswaBaru);
      setMahasiswa((prev) => [...prev, res.data]);
    } catch (requestError) {
      handleMutationError(requestError, "Gagal menambah data mahasiswa");
    }
  }

  async function handleEdit(id, mahasiswaBaru) {
    setRequestError("");
    try {
      const res = await api.put(`/mahasiswa/${id}`, mahasiswaBaru);
      setMahasiswa((prev) => prev.map((item) => (item._id === id ? res.data : item)));
      return true;
    } catch (requestError) {
      handleMutationError(requestError, "Gagal mengubah data mahasiswa");
      return false;
    }
  }

  async function handleDelete(mahasiswaYangDihapus) {
    if (!window.confirm(`Hapus data mahasiswa ${mahasiswaYangDihapus.nama}?`)) return;
    setRequestError("");
    try {
      await api.delete(`/mahasiswa/${mahasiswaYangDihapus._id}`);
      setMahasiswa((prev) =>
        prev.filter((item) => item._id !== mahasiswaYangDihapus._id)
      );
      if (mahasiswaDiedit?._id === mahasiswaYangDihapus._id) {
        setMahasiswaDiedit(null);
      }
    } catch (requestError) {
      handleMutationError(requestError, "Gagal menghapus data mahasiswa");
    }
  }

  function handleMutationError(requestError, fallback) {
    if (requestError.response?.status === 401) {
      localStorage.removeItem("token");
      setIsLoggedIn(false);
      setMahasiswaDiedit(null);
    }
    setRequestError(getApiErrorMessage(requestError, fallback));
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setMahasiswaDiedit(null);
    setRequestError("");
  }

  function handleLoginBerhasil() {
    setIsLoggedIn(true);
    setRequestError("");
    setError(null);
    setLoading(true);
    setReloadMahasiswa((prev) => prev + 1);
  }

  const mahasiswaTersaring = mahasiswa.filter((m) =>
    m.nama.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <>
      {isLoggedIn ? (
        <>
          <MahasiswaForm
            key={mahasiswaDiedit?._id ?? "tambah"}
            onTambah={handleTambah}
            onSimpan={handleEdit}
            mahasiswaDiedit={mahasiswaDiedit}
            onBatalEdit={() => setMahasiswaDiedit(null)}
          />
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <LoginForm onLoginBerhasil={handleLoginBerhasil} />
      )}
      {requestError && <p className="error">{requestError}</p>}

      <SearchBar keyword={keyword} onSearch={setKeyword} />

      {loading && <p>Memuat...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <MahasiswaList
          mahasiswa={mahasiswaTersaring}
          isLoggedIn={isLoggedIn}
          onEdit={setMahasiswaDiedit}
          onDelete={handleDelete}
        />
      )}

      <footer className="env-footer">Terhubung ke: {API_BASE_URL}</footer>
    </>
  );
}

function App() {
  return (
    <div className="app">
      <PageHeader />
      <Routes>
        <Route path="/" element={<DaftarMahasiswaPage />} />
        <Route path="/prodi" element={<ProdiPage />} />
        <Route path="/tentang" element={<Tentang />} />
      </Routes>
    </div>
  );
}

export default App;
