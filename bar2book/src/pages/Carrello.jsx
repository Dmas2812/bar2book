import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../redux/cartSlice";
import { useState } from "react";

function Carrello() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const totale = items.reduce((acc, item) => acc + Number(item.prezzo), 0);

  // Checkout form controllato
  const [form, setForm] = useState({ nome: "", email: "", indirizzo: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.nome.trim()) e.nome = "Nome obbligatorio";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Email non valida";
    if (!form.indirizzo.trim()) e.indirizzo = "Indirizzo obbligatorio";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (ev) => {
    const { name, value } = ev.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckout = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    alert("Ordine inoltrato! (simulazione)");
    dispatch(clearCart());
    setForm({ nome: "", email: "", indirizzo: "" });
  };

  return (
    <div>
      <h1>Il tuo carrello</h1>

      {items.length === 0 ? (
        <p>Il carrello è vuoto.</p>
      ) : (
        <>
          <ul className="cart-list">
            {items.map((item) => (
              <li key={item.id} className="cart-item">
                <span>{item.nome} - €{item.prezzo}</span>
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="btn-remove"
                >
                  Rimuovi
                </button>
              </li>
            ))}
          </ul>
          <h3>Totale: €{totale}</h3>

          <h2>Checkout</h2>
          <form className="form" onSubmit={handleCheckout} noValidate>
            <label>Nome completo
              <input name="nome" value={form.nome} onChange={handleChange} />
              {errors.nome && <span className="error">{errors.nome}</span>}
            </label>

            <label>Email
              <input name="email" type="email" value={form.email} onChange={handleChange} />
              {errors.email && <span className="error">{errors.email}</span>}
            </label>

            <label>Indirizzo
              <input name="indirizzo" value={form.indirizzo} onChange={handleChange} />
              {errors.indirizzo && <span className="error">{errors.indirizzo}</span>}
            </label>

            <div className="form-actions">
              <button type="submit" className="btn-add">Paga ora</button>
              <button type="button" onClick={()=>dispatch(clearCart())} className="btn-clear">Svuota carrello</button>
            </div>
          </form>
        </>
      )}
    </div>
  );
}

export default Carrello;

