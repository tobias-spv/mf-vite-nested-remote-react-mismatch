import { lazy, Suspense } from "react";

const Example = lazy(() => import("app1/Example"));

export default function App() {
  return (
    <>
      <h1>host</h1>
      <Suspense fallback="Loading app1...">
        <Example />
      </Suspense>
    </>
  );
}
