import React, { Component } from 'react';

class Cart extends Component {
  render() {
    const { cart, total, onRemoveFromCart } = this.props;

    return (
      <div className="card shadow-sm sticky-top" style={{ top: "20px" }}>
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">🛒 Carrito ({cart.length})</h5>
        </div>
        <div className="card-body" style={{ maxHeight: "500px", overflowY: "auto" }}>
          {cart.length === 0 ? (
            <div className="text-center text-muted py-4">
              <span style={{ fontSize: "3rem" }}>🛍️</span>
              <p className="mt-2">Carrito vacío</p>
            </div>
          ) : (
            <>
              <ul className="list-group list-group-flush">
                {cart.map(item => (
                  <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      <span className="fw-bold">{item.name}</span>
                      <span className="badge bg-secondary ms-2">x{item.quantity}</span>
                    </div>
                    <div>
                      <span className="me-2 text-success">${item.price * item.quantity}</span>
                      <button 
                        className="btn btn-danger btn-sm rounded-circle"
                        onClick={() => onRemoveFromCart(item.id)}
                      >
                        ✕
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-3 pt-3 border-top">
                <h5 className="text-end">
                  Total: <span className="text-success">${total.toFixed(2)}</span>
                </h5>
                <button className="btn btn-success w-100" disabled={cart.length === 0}>
                  Finalizar Compra
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }
}

export default Cart;
