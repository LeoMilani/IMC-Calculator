function PegaID() {
    const peso = document.getElementById("weight").value;
    const altura = document.getElementById("height").value;
    return { peso, altura };
}

function CalculoIMC(peso, altura) {
    return peso / (altura * altura);
}

function Main(event) {
    event.preventDefault(); // impede reload

    const dados = PegaID();
    const peso = Number(dados.peso);
    const altura = Number(dados.altura);
    const resultado = document.getElementById("result");

    if (!dados.peso || !dados.altura) {
        resultado.textContent = "Preencha peso e altura.";
        return;
    }

    if (peso <= 0 || altura <= 0) {
        resultado.textContent = "Valores devem ser maiores que zero.";
        return;
    }

    const imc = CalculoIMC(peso, altura);

    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso (magro)";
    } else if (imc < 24.9) {
        classificacao = "Peso normal";
    } else if (imc < 29.9) {
        classificacao = "Sobrepeso";
    } else if (imc < 34.9) {
        classificacao = "Obesidade grau 1";
    } else if (imc < 39.9) {
        classificacao = "Obesidade grau 2";
    } else {
        classificacao = "Obesidade grau 3";
    }

    resultado.textContent = `Seu IMC é ${imc.toFixed(2)} — ${classificacao}`;
}

document
    .getElementById("imcForm")
    .addEventListener("submit", Main);