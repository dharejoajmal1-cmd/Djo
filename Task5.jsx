function Notification() {
  const hasUnread = true;

  return (
    <div>
      {hasUnread && <h3>You have unread notifications!</h3>}
    </div>
  );
}
export default(Notification);