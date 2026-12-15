import { useEffect, useRef, version } from "react";
import { createRoot } from "react-dom/client";

// Renders into its own root, like @module-federation/bridge-react does.
// The react-dom/client import is what must come from the same version as react.
export default function Example() {
  const ref = useRef(null);
  useEffect(() => {
    const root = createRoot(ref.current);
    root.render(<p>app1 Example (react {version})</p>);
    return () => queueMicrotask(() => root.unmount());
  }, []);
  return <div ref={ref} />;
}
