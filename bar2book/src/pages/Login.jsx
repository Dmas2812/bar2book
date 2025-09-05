import { useDispatch, useSelector } from "react-redux";
import { login, logout } from "../redux/userSlice";
import { useState } from "react";

function Login() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);

  const [form, setForm] = useState({ email: "", password: "", role: "user" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Email non valida";
    if (form.password.length < 4) e.password = "Minimo 4 caratteri";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onChange = (ev) => {
    const { name, value } = ev.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleLogin = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    dispatch(login(form.role)); // "user" o "admin"
    alert(`Login effettuato come ${form.role}`);
  };

  if (user.isLoggedIn) {
    return (
      <div>
        <h1>Profilo</h1>
        <p>Ruolo: {user.role}</p>
        <button onClick={() => dispatch(logout())} className="btn-clear">Logout</button>
      </div>
    );
  }

  return (
    <div>
      <h1>Login</h1>
      <form className="form" onSubmit={handleLogin} noValidate>
        <label>Email
          <input name="email" type="email" value={form.email} onChange={onChange} />
          {errors.email && <span className="error">{errors.email}</span>}
        </label>

        <label>Password
          <input name="password" type="password" value={form.password} onChange={onChange} />
          {errors.password && <span className="error">{errors.password}</span>}
        </label>

        <label>Ruolo
          <select name="role" value={form.role} onChange={onChange}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </label>

        <button type="submit" className="btn-add">Accedi</button>
      </form>
    </div>
  );
}

export default Login;
