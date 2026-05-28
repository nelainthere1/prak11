function ActivityItem({ activity, onDelete }) {
  return (
    <li style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid #ddd" }}>
      <span>{activity.text}</span>
      <button onClick={() => onDelete(activity.id)} style={{ background: "#e74c3c", color: "white", border: "none", borderRadius: "4px", padding: "4px 10px", cursor: "pointer" }}>
        Hapus
      </button>
    </li>
  );
}

export default ActivityItem;
