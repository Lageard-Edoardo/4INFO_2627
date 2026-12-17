let utente = {
    nome:"Paolo",
    cognome:'Tocco',
    eta:28
}

let chiave=Object.keys(utente);

for(let i = 0;i < chiave.length;i++){
    let chiavi=chiave[i];
    console.log(chiavi + ": " + utente[chiavi]);
}