function calcularIMC() {
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    if (!peso || !altura) {
        document.getElementById('resultado').innerText = 'Preencha os dois campos!';
        return;
    }
    const imc = peso / (altura * altura);
    document.getElementById('resultado').innerText = `Seu IMC é ${imc.toFixed(2)}`;
}