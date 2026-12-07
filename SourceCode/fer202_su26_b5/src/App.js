import axios from "axios";
import "./App.css";
import ProductItem from "./components/ProductItem";
import Header from "./components/Header";
import { Row, Col } from "react-bootstrap";
import { useEffect, useState } from "react";
import ProductList from "./components/ProductList";
import ProductFilter from "./components/ProductFilter";
import CartList from "./components/CartList";

function App() {
  const API_PRODUCT = "http://localhost:9999/products";
  const API_CART = "http://localhost:9999/carts";

  const [products, setProducts] = useState([]);
  const [carts, setCarts] = useState([]);
  const [error, setError] = useState("");

  // LẤY DỮ LIỆU CHO PRODUCT
  useEffect(() => {
    const getData_Products = async () => {
      try {
        const [productsRes] = await Promise.all([axios.get(API_PRODUCT)]);
        setProducts(productsRes.data);
      } catch (e) {
        console.log("Khong tai duoc du lieu: ", e);
        setError(e.message || "Loi khong tai duoc du lieu");
      }
    };
    getData_Products();
  }, []);

  // LAY DU LIEU CHO CART
  useEffect(() => {
    const getData_Carts = async () => {
      try {
        const [cartsRes] = await Promise.all([axios.get(API_CART)]);
        setCarts(cartsRes.data);
      } catch (e) {
        console.log("Khong tai duoc du lieu: ", e);
        setError(e.message || "Loi khong tai duoc du lieu");
      }
    };
    getData_Carts();
  }, []);

  console.log(carts);

  // XU LY TIM KIEM THEO TITLE
  const [keyword, setKeyword] = useState("");
  const filteredProducts = products.filter((p) => {
    const matchKeyword = p.title.toLowerCase().includes(keyword.toLowerCase());

    return matchKeyword;
  });

  // Xu ly ve shopping cart
  const handleAddToCart = (product) => {
    setCarts((prevCart) => {
      const isExist = prevCart.find((item) => item.id === product.id);
      if (isExist) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // HÀM XỬ LÝ TĂNG SỐ LƯỢNG
  const handleIncrease = (id) => {
    setCarts((prevCart) => {
      return prevCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      );
    });
  };

  const handleDecrease = (id) => {
    setCarts((prevCart) => {
      return prevCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0);
    });
  };

  const handleSaveToCart = async (carts) => {
    try {
      const cartData = {
        id: String(Math.floor(1000 + Math.random() * 9000)),

        products: carts.map((c) => ({
          id: c.id,
          title: c.title,
          price: c.price,
          quantity: c.quantity,
        })),
        
        totalPrice: Number(
          carts.reduce((acc, c) => acc + c.price * c.quantity, 0).toFixed(2),
        ),
      };

      const res = await axios.post(API_CART, cartData);

      alert("Save cart successfully!");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="App">
      <p>{window.location.href}</p>
      <Header />
      <Row>
        <Col md={8}>
          <ProductFilter keyword={keyword} setKeyword={setKeyword} />
          <ProductList products={filteredProducts} addCart={handleAddToCart} />
        </Col>
        <Col md={4}>
          <p>
            <strong>Shopping Cart:</strong>
            <CartList
              carts={carts}
              increase={handleIncrease}
              decrease={handleDecrease}
              onSave={handleSaveToCart}
            />
          </p>
        </Col>
      </Row>
    </div>
  );
}

export default App;
