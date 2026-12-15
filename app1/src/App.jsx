import { lazy, Suspense } from "react";
import Example from "./Example.jsx";

const Button = lazy(() => import("app2/Button"));

export default function App() {
  return (
    <>
      <h1>app1</h1>
      <Example />
      <Suspense fallback="Loading app2...">
        <Button />
      </Suspense>
    </>
  );
}
