import ProdiItem from "./ProdiItem";

function ProdiList({ prodi, isLoggedIn, onEdit, onDelete }) {
  if (prodi.length === 0) {
    return <p className="empty">Belum ada program studi.</p>;
  }

  return (
    <div className="prodi-list">
      {prodi.map((item) => (
        <ProdiItem
          key={item._id}
          prodi={item}
          isLoggedIn={isLoggedIn}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default ProdiList;
