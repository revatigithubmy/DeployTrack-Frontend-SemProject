const StatusBadge = ({ status }) => {

  const colors = {
    CREATED: "bg-gray-600",
    CODE_PUSHED: "bg-blue-600",
    TESTING_DONE: "bg-yellow-600",
    DEPLOYED: "bg-green-600",
  };

  return (
    <span
      className={`
      px-3 py-1 rounded-full text-sm
      ${colors[status]}
      `}
    >
      {status}
    </span>
  );
};

export default StatusBadge;