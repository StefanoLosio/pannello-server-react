import SchedaServer from './SchedaServer'

function Avvisi({ elenco = [] }) {
  return (
    <section className={`avvisi ${elenco.length === 0 ? "avvisi-vuoto" : ""}`}>
      <h2>Avvisi ({elenco.length})</h2>
      
      {elenco.length > 0 ? (
        elenco.map(a => (
          a + " · "
        ))
      ) : (
        <p>Nessun avviso</p>
      )}
    </section>
  )
}

export default Avvisi
