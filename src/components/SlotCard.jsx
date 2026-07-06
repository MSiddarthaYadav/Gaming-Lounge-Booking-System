function SlotCard({ session, onBook }) {
  return (
    <div className="card">
      <h3>{session.facility}</h3>
      <p>{session.date}</p>
      <p>{session.time}</p>

      <button disabled={!session.available} onClick={() => onBook(session.id)}>
        {session.available ? "Reserve" : "Booked"}
      </button>
    </div>
  );
}

export default SlotCard;