function BookingCard({ reservation }) {
  return (
    <div className="card">
      <p>User: {reservation.user}</p>
      <p>Status: {reservation.status}</p>
    </div>
  );
}

export default BookingCard;