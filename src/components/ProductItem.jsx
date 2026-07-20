import React, { Component } from 'react';

class ProductItem extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isInCart: false
    };
  }

  handleAddToCart = () => {
    this.props.onAddToCart(this.props.product);
    this.setState({ isInCart: true });
    setTimeout(() => {
      this.setState({ isInCart: false });
    }, 2000);
  };

  render() {
    const { product } = this.props;
    const { isInCart } = this.state;

    return (
      <div className="col-md-6 col-lg-4 mb-4">
        <div className="card h-100 shadow-sm">
          <div className="card-body d-flex flex-column">
            <div className="text-center mb-3">
              <span style={{ fontSize: "3rem" }}>📦</span>
            </div>
            <h5 className="card-title text-center">{product.name}</h5>
            <p className="card-text text-center">
              <strong className="text-primary">${product.price}</strong>
            </p>
            <p className="card-text text-center">
              <small className="text-muted">Stock: {product.stock}</small>
            </p>
            <button 
              className={`btn ${isInCart ? 'btn-success' : 'btn-primary'} w-100 mt-auto`}
              onClick={this.handleAddToCart}
              disabled={product.stock === 0}
            >
              {isInCart ? '✅ ¡Agregado!' : '🛒 Agregar al Carrito'}
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default ProductItem;
