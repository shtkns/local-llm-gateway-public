import "./css/styles.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import Home from "./components/Home";
import TalkFrame from "./components/Talk/TalkFrame";
import NotFound from "./components/NotFound";

import { AccountsProvider } from "./contexts/AccountsContext";
import { OpenProvider } from "./contexts/OpenContext";
import { TalksProvider } from "./contexts/TalksContext";

export default function App() {
  return (
    <Router>
      <AccountsProvider>
        <TalksProvider>
          <Routes>
            <Route
              path="/"
              element={
                <OpenProvider>
                  <Home />
                </OpenProvider>
              }
            />
            <Route
              path="/:accountName/:talk"
              element={
                <OpenProvider>
                  <TalkFrame />
                </OpenProvider>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </TalksProvider>
      </AccountsProvider>
    </Router>
  );
}
