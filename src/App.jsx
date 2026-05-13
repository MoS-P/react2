import { useContext, useState } from 'react';
import { CartContext } from './CartContext';
import './App.css';

function App() {
  const [products, setProducts] = useState([
    { id: 1, 
      title: 'laptop', 
      price: 1349.99, 
      image: '/img/laptop.jpg'
    },

    { 
      id: 2, 
      title: 'phone', 
      price: 849.99, 
      image: '/img/phone.jpg' 
    },
    { 
      id: 3, 
      title: 'tablet', 
      price: 600.00, 
      image: '/img/ipad.jpg' 
    },
    { 
      id: 4, 
      title: 'headphones', 
      price: 199.99, 
      image: '/img/headphones.jpg' 
    },
  ]);

  const { cart, addToCart, removeFromCart, sum } = useContext(CartContext);

  return (
    <>
      <div className="App">
        <table border="1" cellPadding="10" cellSpacing="0" 
          style={{ margin: '20px auto', width: '80%', textAlign: 'center', borderColor: '#ad0000' }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Price</th>
              <th>Image</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.title}</td>
                <td>{product.price}</td>
                <td><img src={product.image} alt={product.title} /></td>
                <td><button onClick={() => addToCart(product)}>Add to Cart</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="cart">
        <table style={{ margin: '20px auto', width: '80%', textAlign: 'center', borderColor: '#ad0000' }} border="1" cellPadding="10" cellSpacing="0">
          <thead>
            <tr>
              <th>Title</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item, index) => (
              <tr key={index}>
                <td>{item.title}</td>
                <td>${item.price.toFixed(2)}</td>
                <td><button onClick={() => removeFromCart(index)}>Remove</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2 style={{ textAlign: 'center' }}>Total: ${sum.toFixed(2)}</h2>
      </div>
    </>
  );
}

export default App;
