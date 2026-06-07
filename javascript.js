function Quemtadevendo(moises,leonardo){
    if(moises > leonardo){
        return "Moises esta devendo para o Leonardo"
    }else{
        return "Leonardo esta devendo para o Moises"
    }
}

const moises= Quemtadevendo(100,50)
const leonardo= Quemtadevendo(90,10)
console.log(moises)
console.log(leonardo)