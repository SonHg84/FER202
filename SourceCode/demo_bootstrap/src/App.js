import './App.css';
import ProductList from './components/ProductList';
import products from './data/product';

function App() {
  return (
    <div className="App">
      <ProductList products={products}/>
    </div>
  );
}

export default App;
