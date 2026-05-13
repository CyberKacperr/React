import { useState } from "react";
import Show from "./Show";

function App() {
  const [name, setName] = useState({
    imie: "",
    nazwisko: "",
  });

  const [names, setNames] = useState([]);
  function HandleSubmit(e) {
    e.preventDefault();

    setNames([...names, name]);
    setName({ imie: "", nazwisko: "" });
  }
  return (
    <>
      <div className="app">
        <form onSubmit={HandleSubmit}>
          <input
            value={name.imie}
            onChange={(e) => setName({ ...name, imie: e.target.value })}
          />
          <input
            value={name.nazwisko}
            onChange={(e) => setName({ ...name, nazwisko: e.target.value })}
          />

          <button type="submit">Submit</button>
        </form>
        <Show data={names} />
      </div>
    </>
  );
}

export default App;
