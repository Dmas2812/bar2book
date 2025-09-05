import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { useState } from "react";

function Catalogo() {
  const dispatch = useDispatch();
  const prodotti = useSelector((state) => state.products.items);
  const [query, setQuery] = useState("");

  const filtered = prodotti.filter(p =>
    p.nome.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <h1>Catalogo Libri</h1>

      <form className="form-inline" onSubmit={(e)=>e.preventDefault()}>
        <input
          type="text"
          placeholder="Cerca titolo..."
          value={query}
          onChange={(e)=>setQuery(e.target.value)}
        />
      </form>

      <ul className="product-list">
        {filtered.map((p) => (
          <li key={p.id} className="product-item">
            <span>{p.nome} — €{p.prezzo} <small>({p.categoria})</small></span>
            <button onClick={() => dispatch(addToCart(p))} className="btn-add">
              Aggiungi
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Catalogo;

