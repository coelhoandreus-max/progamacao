let opcao = parseInt(prompt(
    "Escolha uma figura:\n" +
    "1 - Quadrado\n" +
    "2 - Retângulo\n" +
    "3 - Círculo"
));

switch (opcao) {

    case 1:
        let lado = parseFloat(prompt("Digite o valor do lado:"));
        let areaQuadrado = lado * lado;
        alert("Área do quadrado: " + areaQuadrado);
        break;

    case 2:
        let base = parseFloat(prompt("Digite a base:"));
        let altura = parseFloat(prompt("Digite a altura:"));
        let areaRetangulo = base * altura;
        alert("Área do retângulo: " + areaRetangulo);
        break;

    case 3:
        let raio = parseFloat(prompt("Digite o raio:"));
        let areaCirculo = 3.14 * raio * raio;
        alert("Área do círculo: " + areaCirculo);
        break;

    default:
        alert("Opção inválida.");
}