import { useState } from 'react'
import './App.css'
import {sistema, servers, avvisi} from './dati'
import { SOGLIE, statoServer, contaPerStato, cpuMedia, piuLento, trovaServer } from './calcoli'
import Riepilogo from './Riepilogo'
import Intestazione from './Intestazione'
import SchedaServer from './SchedaServer'
import GrigliaServer from './GrigliaServer'
import ServerInEvidenza from './ServerInEvidenza'
import Avvisi from './Avvisi'

function App() {
  const [count, setCount] = useState(0)

  /*
  console.log("numero server: " + servers.length)
  console.log("numero avvisi: " + avvisi.length)

  console.log(JSON.stringify(SOGLIE))
  console.log("numero server in stato critico = " + contaPerStato(servers, "critico"))

  console.log("cpuMedia = " + cpuMedia(servers))
  console.log("piuLento = " + piuLento(servers))
  console.log("server chiamato web-02 = " + JSON.stringify(trovaServer(servers, "web-02")))
  console.log("server chiamato web-07 = " + JSON.stringify(trovaServer(servers, "web-07")))
  */

  const numeroServerOnline = servers.length - contaPerStato(servers, "offline")

  const cercato = "db-01"

  return (
    <>
      <Intestazione
        nome={sistema.nome}
        aggiornato="ora"
        online={numeroServerOnline}
        totale={servers.length}
      >
      </Intestazione>
      
      <Riepilogo 
        ok={contaPerStato(servers, "ok")}
        attenzione={contaPerStato(servers, "attenzione")}
        critici={contaPerStato(servers, "critico")}
        offline={contaPerStato(servers, "offline")}
        mediaCpu={cpuMedia(servers)}
        lento={piuLento(servers)}
      ></Riepilogo>

      <GrigliaServer servers={servers}></GrigliaServer>

      <ServerInEvidenza cercato={cercato} server={trovaServer(servers,cercato)}></ServerInEvidenza>
      <Avvisi elenco={avvisi}></Avvisi>
    </>
  )
}

export default App
