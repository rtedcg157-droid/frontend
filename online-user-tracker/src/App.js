import OnlineUserProvider from "../src/context/OnlineUserContext";
import OnlineUserTracker from "../src/components/OnlineUserTracker";

function App() {
  return (
    <OnlineUserProvider>
      <OnlineUserTracker />
    </OnlineUserProvider>
  );
}

export default App;
