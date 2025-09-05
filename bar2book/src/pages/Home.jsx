import { useEffect, useState } from "react";
import { fetchRandomCocktail } from "../services/api";

function Home() {
  const [drink, setDrink] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const d = await fetchRandomCocktail();
        setDrink(d);
      } catch (e) {
        setError("Impossibile caricare la ricetta del giorno.");
      }
    })();
  }, []);

  return (
    <div>
      <h1>🍸 Benvenuto in BarBooks</h1>
      <p>
        Scopri i nostri libri sul mondo del bar, partendo dalla storia, dagli alchimisti arabi ai corsari, dai punch ai cocktail come li conosciamo oggi. 
        In più scopri il libro di ricette che include i cocktail dimenticati e gli indimenticabili fino alle creazioni moderne.        creazioni. Ordina ora e diventa un esperto bartender!
      </p>

      <section className="featured">
        <h2>Proposta del giorno:</h2>
        {error && <p className="error">{error}</p>}
        {!error && !drink && <p>Caricamento...</p>}
        {drink && (
          <div className="card">
            <div className="card-media">
              <img src={drink.strDrinkThumb} alt={drink.strDrink} />
            </div>
            <div className="card-content">
              <h3>{drink.strDrink}</h3>
              <p>{drink.strInstructions}</p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;

