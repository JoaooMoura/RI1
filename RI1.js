const Personagem = [
{   
    nome:"Thanos",
    codinome: "Titã Louco",
    armaPrincipal: "Manópla do Infinito",
    armaSecundaria: "Espada de dois Gumes",
    velocidade: 50,
    força: 100,
    resistencia: 80,
    descricao: function(){
        return `Nome do Personagem: ${this.nome} \n
        Codinome do Personagem: ${this.codinome}\n
        Arma Principal: ${this.armaPrincipal} \n
        Arma Secundaria: ${this.armaSecundaria}\n
        Nivel de força: ${this.força} \n
        Nivel de velocidade: ${this.velocidade} \n
        Nivel de resistencia: ${this.resistencia}`
    }
},
{   
    nome:"Thor",
    codinome: "Deus do Trovão",
    armaPrincipal: "Mjolnir",
    armaSecundaria: "Stormbreaker",
    velocidade: 70,
    força: 80,
    resistencia: 70,
    descricao: function(){
        return `Nome do Personagem: ${this.nome} \n
        Codinome do Personagem: ${this.codinome}\n
        Arma Principal: ${this.armaPrincipal} \n
        Arma Secundaria: ${this.armaSecundaria}\n
        Nivel de força: ${this.força} \n
        Nivel de velocidade: ${this.velocidade} \n
        Nivel de resistencia: ${this.resistencia}`
    }
},
{
    nome:"Tony Stark",
    codinome: "Homem de Ferro",
    armaPrincipal: "Armadura de Nanotecnologia",
    armaSecundaria: "",
    velocidade: 50,
    força: 60,
    resistencia: 70,
    descricao: function(){
        return `Nome do Personagem: ${this.nome} \n
        Codinome do Personagem: ${this.codinome}\n
        Arma Principal: ${this.armaPrincipal} \n
        Arma Secundaria: ${this.armaSecundaria}\n
        Nivel de força: ${this.força} \n
        Nivel de velocidade: ${this.velocidade} \n
        Nivel de resistencia: ${this.resistencia}`
    }
},
{
    nome:"Bruce Banner",
    codinome: "Hulk",
    armaPrincipal: "Punhos",
    armaSecundaria: "",
    velocidade: 70,
    força: 80,
    resistencia: 100,
    descricao: function(){
        return `Nome do Personagem: ${this.nome} \n
        Codinome do Personagem: ${this.codinome}\n
        Arma Principal: ${this.armaPrincipal} \n
        Arma Secundaria: ${this.armaSecundaria}\n
        Nivel de força: ${this.força} \n
        Nivel de velocidade: ${this.velocidade} \n
        Nivel de resistencia: ${this.resistencia}`
    }
},
{
    nome:"Steve Rogers",
    codinome: "Capitão América",
    armaPrincipal: "Escudo",
    armaSecundaria: "",
    velocidade: 60,
    força: 60,
    resistencia: 70,
    descricao: function(){
        return `Nome do Personagem: ${this.nome} \n
        Codinome do Personagem: ${this.codinome}\n
        Arma Principal: ${this.armaPrincipal} \n
        Arma Secundaria: ${this.armaSecundaria}\n
        Nivel de força: ${this.força} \n
        Nivel de velocidade: ${this.velocidade} \n
        Nivel de resistencia: ${this.resistencia}`
    }
},
{
    nome:"Natasha Romanoff",
    codinome: "Viúva Negra",
    armaPrincipal: "Glock",
    armaSecundaria: "",
    velocidade: 50,
    força: 40,
    resistencia: 30,
    descricao: function(){
        return `Nome do Personagem: ${this.nome} \n
        Codinome do Personagem: ${this.codinome}\n
        Arma Principal: ${this.armaPrincipal} \n
        Arma Secundaria: ${this.armaSecundaria}\n
        Nivel de força: ${this.força} \n
        Nivel de velocidade: ${this.velocidade} \n
        Nivel de resistencia: ${this.resistencia}`
    }
}]

for (let count = 0; count< Personagem.length; count++){
   const lutador = Personagem[count];
   const Poder = lutador.força + lutador.velocidade + lutador.resistencia;

   for (let count2 = count + 1; count2 < Personagem.length; count2++){
    const oponente = Personagem[count2]
    const PoderOp = oponente.força + oponente.velocidade + oponente.resistencia;

    if (Poder > PoderOp){
        console.log(`${lutador.codinome} vs ${oponente.codinome}`)
        console.log(`${lutador.codinome} VENCE!!!`)
    }
    else if (Poder < PoderOp){
        console.log(`${lutador.codinome} vs ${oponente.codinome}`)
        console.log(`${oponente.codinome} VENCE!!!`)
    }
    else{
        console.log(`${lutador.codinome} vs ${oponente.codinome}`)
        console.log(`EMPATE!!!`)
    }
    console.log('=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=')
   } 
   
}