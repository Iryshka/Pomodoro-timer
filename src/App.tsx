import AppLayout from "./components/AppLayout/AppLayout.tsx";
import PomodoroTimer from "./components/PomodoroTimer/PomodoroTimer.tsx";

function App() {
  return (
    <>
      <AppLayout>
        <PomodoroTimer />
      </AppLayout>
    </>
  );
}

export default App;
