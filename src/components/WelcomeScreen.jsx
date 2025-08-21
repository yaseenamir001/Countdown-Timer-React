import Button from "./Button";

export default function WelcomeScreen({ onStart }) {
  return (
    <div className="text-center">
      <h1 className="text-2xl sm:text-4xl font-bold mb-8">
        ⏳ Countdown Timer
      </h1>
      <Button
        onClick={onStart}
        className=" bg-blue-500 hover:bg-blue-600 w-full max-w-[120px] mx-auto"
      >
        Start
      </Button>
    </div>
  );
}
