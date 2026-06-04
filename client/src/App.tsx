import { useMemo } from "react";
import "./App.css";
import ProductSection from "./controller/ProductSection";
import { FetchProductApi } from "./infrastructure/api";

function App() {
  const repository = useMemo(() => new FetchProductApi(), []);

  return <ProductSection repository={repository} />;
}

export default App;
