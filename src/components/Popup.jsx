import Button from "./Button";

export default function Popup({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-gray-700 p-6 rounded-2xl flex flex-col items-center justify-center shadow-lg text-center w-[90%] max-w-[400px] min-h-[180px]">
        <p className="text-2xl mb-6">{message}</p>
        <Button onClick={onClose} className=" bg-blue-500 hover:bg-blue-600">
          OK
        </Button>
      </div>
    </div>
  );
}
