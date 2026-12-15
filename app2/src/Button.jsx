import { useState, version } from "react";

export default function Button() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      app2 Button, clicked {count} times (react {version})
    </button>
  );
}
