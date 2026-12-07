function ProdiItem({ prodi, isLoggedIn, onEdit, onDelete }) {
  return (
    <div className="card">
      <h3>{prodi.nama}</h3>
      <p>Jenjang: {prodi.jenjang || "S1"}</p>
      {isLoggedIn && (
        <div className="prodi-actions">
          <button type="button" onClick={() => onEdit(prodi)}>Edit</button>
          <button
            type="button"
            className="danger-button"
            onClick={() => onDelete(prodi)}
          >
            Hapus
          </button>
        </div>
      )}
    </div>
  );
}

export default ProdiItem;
