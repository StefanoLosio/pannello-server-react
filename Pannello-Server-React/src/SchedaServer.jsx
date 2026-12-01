import BadgeStato from "./BadgeStato"
import {statoServer} from './calcoli'

function SchedaServer({server}) {
  const stato = statoServer(server)
  return (
    <>
      <div className={`scheda scheda-${stato}`}>
        <h3>{server.nome}</h3> <BadgeStato stato={stato}></BadgeStato>
        <p className="ruolo">{server.ruolo} · {server.sede} · {server.ip}</p>
        <p>CPU: {server.online==false ? "-" : server.cpu + "%"}</p>
        <p>Latenza: {server.online==false ? "-" : server.latenza + " ms"}</p>
        <p>Servizi: {server.servizi.length==0 ? "nessuno" : server.servizi.join(", ")}</p>
        <p>Manutenzione: {server.manutenzione ? server.manutenzione.data + ", " + server.manutenzione.motivo : "nessuna in programma"}</p>
      </div>
    </>
  )
}

export default SchedaServer