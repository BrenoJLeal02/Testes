function calcularIMC(peso, altura) {
    if (peso <= 0 || altura <= 0) {
        throw new Error("Peso e altura devem ser valores positivos.");
    }
    
    const imc = peso / (altura * altura);
    
    return parseFloat(imc.toFixed(1)); 
}

function classificarIMC(imc) {
    if (imc < 18.5) {
        return 'Baixo Peso';
    } else if (imc <= 24.9) {
        return 'Peso Normal';
    } else if (imc <= 29.9) {
        return 'Sobrepeso';
    } else if (imc <= 34.9) {
        return 'Obesidade Grau I';
    } else if (imc <= 39.9) {
        return 'Obesidade Grau II (Severa)';
    } else {
        return 'Obesidade Grau III (Mórbida)';
    }
}

module.exports = { calcularIMC, classificarIMC };