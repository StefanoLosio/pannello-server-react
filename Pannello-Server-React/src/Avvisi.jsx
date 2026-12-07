function Avvisi({ elenco = [] }) {
  return (
    <section className={`avvisi ${elenco.length === 0 ? "avvisi-vuoto" : ""}`}>
      <h2>Avvisi ({elenco.length})</h2>
      
      {elenco.length > 0 ? (
        <p>{elenco.join(" · ")}</p>
      ) : (
        <p>Nessun avviso</p>
      )}
    </section>
  );
}

export default Avvisi;
