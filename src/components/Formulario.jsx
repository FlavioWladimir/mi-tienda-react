import React, { Component } from 'react';
import { db } from '../firebase/firebaseConfig';
import { collection, addDoc } from 'firebase/firestore';
import SimpleReactValidator from 'simple-react-validator';

class Formulario extends Component {
  constructor(props) {
    super(props);
    this.state = {
      nombre: '',
      email: '',
      telefono: '',
      mensaje: '',
      enviado: false,
      error: null,
      cargando: false
    };

    this.validator = new SimpleReactValidator({
      className: 'text-danger small',
      messages: {
        required: '⚠️ Este campo es obligatorio',
        email: '⚠️ Email inválido',
        min: '⚠️ Mínimo :count caracteres'
      }
    });
  }

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: value }, () => {
      this.validator.showMessages();
    });
  };

  handleSubmit = async (e) => {
    e.preventDefault();
    
    if (this.validator.allValid()) {
      try {
        this.setState({ cargando: true, error: null });
        
        const formData = {
          nombre: this.state.nombre.trim(),
          email: this.state.email.trim(),
          telefono: this.state.telefono.trim(),
          mensaje: this.state.mensaje.trim(),
          fecha: new Date().toISOString(),
          timestamp: new Date().getTime()
        };

        await addDoc(collection(db, 'formularios'), formData);
        console.log('✅ Formulario guardado');

        this.setState({
          enviado: true,
          cargando: false,
          nombre: '',
          email: '',
          telefono: '',
          mensaje: ''
        });

        setTimeout(() => {
          this.setState({ enviado: false });
        }, 5000);

      } catch (error) {
        console.error('❌ Error:', error);
        this.setState({
          error: 'Error al enviar. Intenta nuevamente.',
          cargando: false
        });
      }
    } else {
      this.validator.showMessages();
    }
  };

  render() {
    const { nombre, email, telefono, mensaje, enviado, error, cargando } = this.state;

    return (
      <div className="container mt-4">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow-lg">
              <div className="card-header bg-primary text-white">
                <h4 className="mb-0">📝 Formulario de Contacto</h4>
              </div>
              <div className="card-body">
                {enviado && (
                  <div className="alert alert-success">
                    ✅ ¡Formulario enviado exitosamente!
                  </div>
                )}
                {error && (
                  <div className="alert alert-danger">
                    ⚠️ {error}
                  </div>
                )}

                <form onSubmit={this.handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label fw-bold">Nombre *</label>
                    <input
                      type="text"
                      name="nombre"
                      className="form-control"
                      value={nombre}
                      onChange={this.handleChange}
                      placeholder="Tu nombre completo"
                    />
                    {this.validator.message('nombre', nombre, 'required|min:3')}
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-bold">Email *</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      value={email}
                      onChange={this.handleChange}
                      placeholder="ejemplo@correo.com"
                    />
                    {this.validator.message('email', email, 'required|email')}
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-bold">Teléfono</label>
                    <input
                      type="text"
                      name="telefono"
                      className="form-control"
                      value={telefono}
                      onChange={this.handleChange}
                      placeholder="+569 1234 5678"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-bold">Mensaje *</label>
                    <textarea
                      name="mensaje"
                      className="form-control"
                      rows="4"
                      value={mensaje}
                      onChange={this.handleChange}
                      placeholder="Escribe tu mensaje..."
                    />
                    {this.validator.message('mensaje', mensaje, 'required|min:5')}
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-100"
                    disabled={cargando}
                  >
                    {cargando ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" />
                        Enviando...
                      </>
                    ) : (
                      '📤 Enviar Formulario'
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default Formulario;
