import { useState } from "react";

function ProdiForm({ prodiDiedit, onSimpan, onBatalEdit }) {
  const [nama, setNama] = useState(prodiDiedit?.nama ?? "");
  const [jenjang, setJenjang] = useState(prodiDiedit?.jenjang ?? "S1");

  function handleSubmit(e) {
    e.preventDefault();
    const namaBersih = nama.trim();
    if (!namaBersih) return;
    onSimpan({ nama: namaBersih, jenjang });
  }

  return (
    <form className="prodi-form" onSubmit={handleSubmit}>
      <input
        value={nama}
        onChange={(e) => setNama(e.target.value)}
        placeholder="Nama Program Studi"
        aria-label="Nama Program Studi"
        required
      />
      <select
        value={jenjang}
        onChange={(e) => setJenjang(e.target.value)}
        aria-label="Jenjang"
      >
        <option value="D3">D3</option>
        <option value="S1">S1</option>
        <option value="S2">S2</option>
      </select>
      <button type="submit">{prodiDiedit ? "Simpan" : "Tambah"}</button>
      {prodiDiedit && (
        <button type="button" className="secondary-button" onClick={onBatalEdit}>
          Batal
        </button>
      )}
    </form>
  );
}

export default ProdiForm;
