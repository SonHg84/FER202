import logo from './logo.svg';
import './App.css';

function App() {
  const initStudent = {
    id: 1,
    name: "Hoang Van Son",
    age: 20
  }

  // Thay doi ten cua no la Hoang Giang Son va tuoi la 25
  const handleSaveToCart = async (carts) => {
    const res = await axios.get(API_CART);
    const oldCarts = res.data;

    // Them moi hoac cap nhap so luong
    await Promise.all(
      carts.map((c) => {
        const isExisting = oldCarts.find((f) => f.id === c.id);

        if (isExisting) {
          return axios.patch(`${API_CART}/${c.id}`, {...c, quantity: c.quantity + 1})
        }

        return axios.put(API_CART, c);
      })
    );
  }

  console.log(updateInformation);
  return (
    <div className="App">

    </div>
  );
}

export default App;
