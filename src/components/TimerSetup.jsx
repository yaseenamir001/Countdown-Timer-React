import Button from "./Button";

function TimeInput({ placeholder, value, onChange, min, max }) {
  return (
    <input
      type="number"
      placeholder={placeholder}
      value={value}
      min={min}
      max={max}
      onChange={(e) => {
        let val = e.target.value;
        if (val === "") {
          onChange("");
          return;
        }
        val = Math.max(min, Math.min(max, Number(val)));
        onChange(val);
      }}
      className="w-20 p-3 text-center rounded-xl text-white font-semibold
                 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 
                 shadow-sm placeholder-gray-400"
    />
  );
}

export default function TimerSetup({ time, setTime, onStart }) {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-8">🚀 Set Your Timer</h1>
      <div className="flex justify-center gap-4 mb-6">
        <TimeInput
          placeholder="HH"
          value={time.hours}
          min={0}
          max={99}
          onChange={(val) => setTime({ ...time, hours: val })}
        />
        <TimeInput
          placeholder="MM"
          value={time.minutes}
          min={0}
          max={59}
          onChange={(val) => setTime({ ...time, minutes: val })}
        />
        <TimeInput
          placeholder="SS"
          value={time.seconds}
          min={0}
          max={59}
          onChange={(val) => setTime({ ...time, seconds: val })}
        />
      </div>
      <Button onClick={onStart} className=" bg-blue-500 hover:bg-blue-600">
        Start Timer
      </Button>
    </div>
  );
}
