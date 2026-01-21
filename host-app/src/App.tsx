import { lazy } from "react";

const TestPage = lazy(() => import("remote_app/TestPage"));

function App() {
  return (
    <>
      <TestPage />
    </>
  );
}

export default App;
