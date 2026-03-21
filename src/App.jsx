import Header from "./components/Header.jsx";
import Game from "./components/Game.jsx";
import GameOver from "./components/GameOver.jsx";
import Log from "./components/Log.jsx";
function App() {
  return (
    <div>
      <Header gameName="Monster Slayer" />
      <Game />
    </div>
  );
}

export default App;
