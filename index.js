const form = document.querySelector('.form');
form.querySelector('.calculo').innerHTML = `<b>Resultado</b>`;
function calcular(evento){
    evento.preventDefault();
    
    const peso = Number(form.querySelector('#peso').value);
    const altura = Number(form.querySelector('#altura').value);
    
    const imc = peso / (altura * altura);
    
    console.log(imc.toFixed(1));
    if(!peso || !altura || peso < 5){
        form.querySelector('.calculo').innerHTML = `<b>Peso ou Altura inválido</b>`;
        form.querySelector('.calculo').style = 'background-color: red';
        return;
    }else {
        form.querySelector('.calculo').style = 'background-color: #1b4764 ';
    }
    
    // if(imc < 18.5){
    //     form.querySelector('.calculo').innerHTML = `<b>Seu IMC é ${imc.toFixed(1)} (Abaixo do peso)</b>`;
    // } else if (imc == 18.5 || imc <= 24.9){
    //     form.querySelector('.calculo').innerHTML = `<b>Seu IMC é ${imc.toFixed(1)} (Peso normal)</b>`;
    // } else if (imc == 25 || imc <= 29.9){
    //     form.querySelector('.calculo').innerHTML = `<b>Seu IMC é ${imc.toFixed(1)} (Sobrepeso)</b>`;
    // } else if (imc == 30 || imc <= 34.9){
    //     form.querySelector('.calculo').innerHTML = `<b>Seu IMC é ${imc.toFixed(1)} (Obesidade grau 1)</b>`;
    // } else if (imc >= 35 && imc <= 39.9){   
    //     form.querySelector('.calculo').innerHTML = `<b>Seu IMC é ${imc.toFixed(1)} (Obesidade grau 2)</b>`;
    // } else {
    //     form.querySelector('.calculo').innerHTML = `<b>Seu IMC é ${imc.toFixed(1)} (Obesidade grau 3)</b>`;
    // }

    if(imc >= 39.9){
        form.querySelector('.calculo').innerHTML = `<b>Seu IMC é ${imc.toFixed(1)} (Obesidade grau 3)</b>`;
    }
    else if (imc >= 34.9){
        form.querySelector('.calculo').innerHTML = `<b>Seu IMC é ${imc.toFixed(1)} (Obesidade grau 2)</b>`;
    }
    else if (imc >= 29.9){
        form.querySelector('.calculo').innerHTML = `<b>Seu IMC é ${imc.toFixed(1)} (Obesidade grau 1)</b>`;
    }
    else if (imc >= 24.9){
        form.querySelector('.calculo').innerHTML = `<b>Seu IMC é ${imc.toFixed(1)} (Sobrepeso)</b>`;
    }
    else if (imc >= 18.5){
        form.querySelector('.calculo').innerHTML = `<b>Seu IMC é ${imc.toFixed(1)} (Peso normal)</b>`;
    }
    else {
        form.querySelector('.calculo').innerHTML = `<b>Seu IMC é ${imc.toFixed(1)} (Abaixo do peso)</b>`;
} 
}

form.addEventListener('submit', calcular);

