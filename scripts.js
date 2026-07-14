let opcao = Number(prompt("Escolha a média:\n1 - 2 notas\n2 - 3 notas\n3 - 4 notas"));

let nota1, nota2, nota3, nota4, media;

switch (opcao) {

    case 1:
        nota1 = Number(prompt("Digite a primeira nota:"));
        nota2 = Number(prompt("Digite a segunda nota:"));

        media = (nota1 + nota2) / 2;

        alert("Tipo de média: 2 notas\nNotas: " + nota1 + " e " + nota2 + "\nMédia: " + media.toFixed(2));
        break;

    case 2:
        nota1 = Number(prompt("Digite a primeira nota:"));
        nota2 = Number(prompt("Digite a segunda nota:"));
        nota3 = Number(prompt("Digite a terceira nota:"));

        media = (nota1 + nota2 + nota3) / 3;

        alert("Tipo de média: 3 notas\nNotas: " + nota1 + ", " + nota2 + ", " + nota3 + "\nMédia: " + media.toFixed(2));
        break;

    case 3:
        nota1 = Number(prompt("Digite a primeira nota:"));
        nota2 = Number(prompt("Digite a segunda nota:"));
        nota3 = Number(prompt("Digite a terceira nota:"));
        nota4 = Number(prompt("Digite a quarta nota:"));

        media = (nota1 + nota2 + nota3 + nota4) / 4;

        alert("Tipo de média: 4 notas\nNotas: " + nota1 + ", " + nota2 + ", " + nota3 + ", " + nota4 + "\nMédia: " + media.toFixed(2));
        break;

    default:
        alert("Opção de cálculo inválida.");
}