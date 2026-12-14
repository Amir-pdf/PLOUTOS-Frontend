import { useEffect } from "react";
import { testConnection } from "./services/api";

function App() {

  useEffect(() => {
    testConnection()
        .then(data => console.log(data))
        .catch(error => console.error(error));
  }, []);

  return (
      <h1>Hello World Frontend</h1>
  );
}

export default App;