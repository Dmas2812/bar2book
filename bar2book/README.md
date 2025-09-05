<!-- # React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project. -->

# 🍸 BarBook

Un piccolo **e-commerce di libri da bar**, sviluppato come progetto finale per il corso di Front-End

---

## 🚀 Tecnologie usate
- [React 18](https://react.dev/) + [Vite](https://vitejs.dev/) per la struttura dell'app
- [React Router DOM 6](https://reactrouter.com/) per la navigazione tra pagine
- [Redux Toolkit](https://redux-toolkit.js.org/) per la gestione dello stato globale
- [TheCocktailDB API](https://www.thecocktaildb.com/api.php) per recuperare dinamicamente cocktail casuali

---

## 📂 Funzionalità principali


- **Home**: descrizione del sito e ricetta del giorno caricata da API esterna.
- **Catalogo**: lista dei libri disponibili (presi dallo store Redux), con filtro di ricerca.
- **Carrello**: gestione degli articoli selezionati e form di checkout con validazione.
- **Login/Profilo**: login simulato con ruoli (User / Admin).
- **Dashboard Admin**: area riservata per creare, modificare ed eliminare ricettari tramite form controllati.

- **API** → consumo di API esterna (TheCocktailDB).
- **Forms** → 4 form controllati con validazione:
  1. Login (email + password + ruolo)
  2. Checkout (nome, email, indirizzo)
  3. Creazione ricettario (Admin)
  4. Modifica/Eliminazione ricettario (Admin)
- **Redux** per carrello, autenticazione utente e gestione prodotti.
- **Routing** con React Router DOM per passare tra le varie pagine senza ricaricare.




