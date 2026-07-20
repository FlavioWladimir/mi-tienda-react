import React, { Component } from 'react';
import ProductItem from './ProductItem';
import Cart from './Cart';

class ProductList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      products: [
        { id: 1, name: '💻 Laptop Gamer', price: 1200, stock: 5 },
        { id: 2, name: '🖱️ Mouse Inalámbrico', price: 45, stock: 10 },
        { id: 3, name: '⌨️ Teclado Mecánico', price: 80, stock: 8 },
        { id: 4, name: '🖥️ Monitor 24"', price: 300, stock: 3 },
        { id: 5, name: '🎧 Audífonos', price: 60, stock: 7 },
        { id: 6, name: '💾 SSD 1TB', price: 150, stock: 4 }
      ],
      cart: [],
      total: 0
    };
  }

  addToCart = (product) => {
    const existing = this.state.cart.find(item => item.id === product.id);
    if (existing) {
      const updatedCart = this.state.cart.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
      this.setState({ cart: updatedCart });
    } else {
      this.setState({
        cart: [...this.state.cart, { ...product, quantity: 1 }]
      });
    }
    this.setState(prev => ({ total: prev.total + product.price }));
  };

  removeFromCart = (productId) => {
    const product = this.state.cart.find(item => item.id === productId);
    if (product) {
      this.setState(prev => ({
        cart: prev.cart.filter(item => item.id !== productId),
        total: prev.total - (product.price * product.quantity)
      }));
    }
  };

  render() {
    return (
      <div className="container mt-4">
        <div className="row">
          <div className="col-lg-8">
            <div className="row">
              {this.state.products.map(product => (
                <ProductItem 
                  key={product.id}
                  product={product}
                  onAddToCart={this.addToCart}
                />
              ))}
            </div>
          </div>
          <div className="col-lg-4">
            <Cart 
              cart={this.state.cart}
              total={this.state.total}
              onRemoveFromCart={this.removeFromCart}
            />
          </div>
        </div>
      </div>
    );
  }
}

export default ProductList;
