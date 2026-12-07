import { useState } from "react";

function MahasiswaCard({ mahasiswa, isLoggedIn, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [nama, setNama] = useState(mahasiswa.nama);
  const [nim, setNim] = useState(mahasiswa.nim);

  function submitEdit(e) {
    e.preventDefault();
    if (!nama.trim() || !/^\d{7}$/.test(nim)) return;
    onEdit(mahasiswa._id, { nama: nama.trim(), nim });
    setEditing(false);
  }

  return (
    <div className="card">
      {editing ? (
        <form className="inline-form" onSubmit={submitEdit}>
          <input value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama" />
          <input value={nim} onChange={(e) => setNim(e.target.value)} placeholder="NIM 7 digit" />
          <button type="submit">Simpan</button>
          <button type="button" className="secondary-button" onClick={() => setEditing(false)}>Batal</button>
        </form>
      ) : (
        <>
          <h3>{mahasiswa.nama}</h3>
          <p>NIM: {mahasiswa.nim}</p>
          {isLoggedIn && (
            <div className="card-actions">
              <button type="button" onClick={() => setEditing(true)}>Edit</button>
              <button type="button" className="danger-button" onClick={() => onDelete(mahasiswa._id)}>Hapus</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default MahasiswaCard;
