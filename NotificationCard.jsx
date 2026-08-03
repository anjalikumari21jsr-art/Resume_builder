function NotificationCard({ title, time }) {
  return (
    <div className="card mb-3 shadow-sm">

      <div className="card-body">

        <h6>{title}</h6>

        <small className="text-muted">
          {time}
        </small>

      </div>

    </div>
  );
}

export default NotificationCard;