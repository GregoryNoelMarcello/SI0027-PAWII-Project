function MahasiswaCard({ mahasiswa, isLoggedIn, onEdit, onDelete }) {
  return (
    <div className="card">
      <h3>{mahasiswa.nama}</h3>
      <p>NIM: {mahasiswa.nim}</p>
      {isLoggedIn && (
        <div className="card-actions">
          <button type="button" onClick={() => onEdit(mahasiswa)}>Edit</button>
          <button type="button" className="danger-button" onClick={() => onDelete(mahasiswa)}>Hapus</button>
        </div>
      )}
    </div>
  );
}

export default MahasiswaCard;
