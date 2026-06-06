const Modal = ({ show, title, children, onClose }) => {

  if (!show) return null;

  return (
    <div className="
      fixed inset-0
      bg-black/70
      flex items-center justify-center
      z-50
    ">
      <div className="
        bg-gray-900
        rounded-3xl
        p-6
        w-[500px]
        border border-purple-500/30
      ">
        <div className="flex justify-between mb-5">

          <h2 className="text-2xl font-bold">
            {title}
          </h2>

          <button onClick={onClose}>
            ✕
          </button>

        </div>

        {children}

      </div>
    </div>
  );
};

export default Modal;