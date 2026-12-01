import SchedaServer from './SchedaServer'

function GrigliaServer({servers}) {
  return (
    <>
      <section className="griglia">
        {servers.map(s => (
            <SchedaServer key={s.ip} server={s}></SchedaServer>
        ))}
      </section>
    </>
  )
}

export default GrigliaServer