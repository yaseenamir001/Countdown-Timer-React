export default function Button({ children, onClick, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-2 rounded-lg font-semibold transition shadow-lg cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
}
