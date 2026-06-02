import "./App.css";
import ProductSection from "./ProductSection";
import { FetchProductApi } from "./api";

const api = new FetchProductApi();

function App() {
  return <ProductSection api={api} />;
}

export default App;
