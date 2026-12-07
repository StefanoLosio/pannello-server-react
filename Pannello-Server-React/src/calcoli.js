export const SOGLIE = {
    attenzione: 70,
    critico: 90
}

export function statoServer(server) {
    if(!server.online){
        return "offline"
    }
    if(server.cpu>=SOGLIE.critico){
        return "critico"
    }
    if(server.cpu>=SOGLIE.attenzione){
        return "attenzione"
    }
    return "ok"
}

export function contaPerStato(servers, stato){
    var num=0
    servers.forEach(s => {
        if(statoServer(s)==stato){
            num++
        }
    });
    return num
}

export function cpuMedia(servers){
    const numeroServerOnline = servers.length - contaPerStato(servers, "offline")
    if(numeroServerOnline > 0){
        var sommaCPU = 0
        servers.forEach(s => {
           sommaCPU += s.cpu 
        });
        return sommaCPU/numeroServerOnline
    }
    return null
}

export function piuLento(servers){
    const numeroServerOnline = servers.length - contaPerStato(servers, "offline")
    if(numeroServerOnline > 0){
        var lento = servers[0]
        servers.forEach(s => {
            if(s.online){
                if(s.latenza < lento.latenza){
                    lento = s
                }
            }
        });
        return lento
    }
    return null
}

export function trovaServer(servers, nome) {
    return servers.find(s => s.nome === nome);
}