import { useDispatch, useSelector } from "react-redux";
import { addProduct, updateProduct, deleteProduct } from "../redux/productsSlice";
import { useState } from "react";

function Dashboard() {
  const user = useSelector((state) => state.user);
  const prodotti = useSelector((state) => state.products.items);
  const dispatch = useDispatch();

  if (user.role !== "admin") {
    return <p>❌ Accesso negato! Solo gli admin possono vedere questa pagina.</p>;
  }

  // Form Crea
  const [createForm, setCreateForm] = useState({ nome: "", prezzo: "", categoria: "" });
  const [createErr, setCreateErr] = useState({});

  const validateCreate = () => {
    const e = {};
    if (!createForm.nome.trim()) e.nome = "Nome obbligatorio";
    if (!createForm.categoria.trim()) e.categoria = "Categoria obbligatoria";
    if (Number(createForm.prezzo) <= 0 || isNaN(Number(createForm.prezzo))) e.prezzo = "Prezzo non valido";
    setCreateErr(e);
    return Object.keys(e).length === 0;
  };

  const onCreate = (ev) => {
    ev.preventDefault();
    if (!validateCreate()) return;
    dispatch(addProduct({ 
      nome: createForm.nome.trim(), 
      prezzo: Number(createForm.prezzo), 
      categoria: createForm.categoria.trim() 
    }));
    setCreateForm({ nome: "", prezzo: "", categoria: "" });
    alert("Ricettario creato!");
  };

  // Form Modifica
  const [editId, setEditId] = useState("");
  const [editForm, setEditForm] = useState({ nome: "", prezzo: "", categoria: "" });
  const [editErr, setEditErr] = useState({});

  const loadForEdit = (id) => {
    const p = prodotti.find(x => String(x.id) === String(id));
    if (!p) return;
    setEditId(p.id);
    setEditForm({ nome: p.nome, prezzo: String(p.prezzo), categoria: p.categoria });
  };

  const validateEdit = () => {
    const e = {};
    if (!editForm.nome.trim()) e.nome = "Nome obbligatorio";
    if (!editForm.categoria.trim()) e.categoria = "Categoria obbligatoria";
    if (Number(editForm.prezzo) <= 0 || isNaN(Number(editForm.prezzo))) e.prezzo = "Prezzo non valido";
    setEditErr(e);
    return Object.keys(e).length === 0;
  };

  const onEdit = (ev) => {
    ev.preventDefault();
    if (!validateEdit()) return;
    dispatch(updateProduct({
      id: editId,
      nome: editForm.nome.trim(),
      prezzo: Number(editForm.prezzo),
      categoria: editForm.categoria.trim(),
    }));
    alert("Ricettario aggiornato!");
  };

  return (
    <div>
      <h1>Dashboard Admin</h1>

      <section>
        <h2>Crea ricettario</h2>
        <form className="form" onSubmit={onCreate} noValidate>
          <label>Nome
            <input value={createForm.nome} onChange={(e)=>setCreateForm(f=>({...f, nome: e.target.value}))}/>
            {createErr.nome && <span className="error">{createErr.nome}</span>}
          </label>
          <label>Prezzo (€)
            <input value={createForm.prezzo} onChange={(e)=>setCreateForm(f=>({...f, prezzo: e.target.value}))}/>
            {createErr.prezzo && <span className="error">{createErr.prezzo}</span>}
          </label>
          <label>Categoria
            <input value={createForm.categoria} onChange={(e)=>setCreateForm(f=>({...f, categoria: e.target.value}))}/>
            {createErr.categoria && <span className="error">{createErr.categoria}</span>}
          </label>
          <button type="submit" className="btn-add">Crea</button>
        </form>
      </section>

      <section>
        <h2>Modifica/Elimina ricettario</h2>
        <div className="form-inline">
          <select value={editId} onChange={(e)=>loadForEdit(e.target.value)}>
            <option value="">— Seleziona —</option>
            {prodotti.map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}
          </select>
          {editId && (
            <button className="btn-remove" onClick={()=>{ dispatch(deleteProduct(editId)); setEditId(""); alert("Eliminato"); }}>
              Elimina
            </button>
          )}
        </div>

        {editId && (
          <form className="form" onSubmit={onEdit} noValidate>
            <label>Nome
              <input value={editForm.nome} onChange={(e)=>setEditForm(f=>({...f, nome: e.target.value}))}/>
              {editErr.nome && <span className="error">{editErr.nome}</span>}
            </label>
            <label>Prezzo (€)
              <input value={editForm.prezzo} onChange={(e)=>setEditForm(f=>({...f, prezzo: e.target.value}))}/>
              {editErr.prezzo && <span className="error">{editErr.prezzo}</span>}
            </label>
            <label>Categoria
              <input value={editForm.categoria} onChange={(e)=>setEditForm(f=>({...f, categoria: e.target.value}))}/>
              {editErr.categoria && <span className="error">{editErr.categoria}</span>}
            </label>
            <button type="submit" className="btn-add">Salva modifiche</button>
          </form>
        )}
      </section>
    </div>
  );
}

export default Dashboard;
