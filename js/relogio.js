// Criação de variaveis.

const Hora = document.getElementById('Hora');
const Minuto = document.getElementById('Minutos');
const Segundo = document.getElementById('Segundo');

//Criação e atribuição da variavel relogio a funcão tempo. 
const relogio = setInterval(function tempo(){
   

    let clock = new Date(); // criação do objeto Date onde contém as funções de hora,minuto e segundo.

    //Variaveis de atribuição das horas,minutos e segundos .

    let hr = clock.getHours();
    let min = clock.getMinutes();
    let sg = clock.getSeconds();

    //Condição parar que o horario seja inserido da forma correta.

    if(hr < 10) hr  = '0'+ hr;
    if(min < 10) min = '0' + min;
    if(sg < 10) sc = '0' + sc;

    Hora.innerHTML = hr; // Inserindo a função das horas no elemento HTML.
    Minutos.innerHTML = min; // Inserindo a função dos minutos no elemento HTML.
    Segundo.innerHTML = sg; // Inserindo a função dos segundos no elemento HTML.

})
