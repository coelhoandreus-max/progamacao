let cargo = Number(prompt("Digite o código do cargo (1 a 5):"));
let horas = Number(prompt("Digite a quantidade de horas trabalhadas:"));

let valorHora;
let nomeCargo;

switch (cargo) {
    case 1:
        nomeCargo = "Programador Júnior";
        valorHora = 35;
        break;

    case 2:
        nomeCargo = "Programador Pleno";
        valorHora = 55;
        break;

    case 3:
        nomeCargo = "Programador Sênior";
        valorHora = 80;
        break;

    case 4:
        nomeCargo = "Analista de Sistemas";
        valorHora = 95;
        break;

    case 5:
        nomeCargo = "Arquiteto de Software";
        valorHora = 130;
        break;

    default:
        alert("Cargo inválido!");
}

if (valorHora) {
    let salario = horas * valorHora;

    alert(
        "Cargo: " + nomeCargo +
        "\nHoras trabalhadas: " + horas +
        "\nValor por hora: R$ " + valorHora.toFixed(2) +
        "\nSalário bruto: R$ " + salario.toFixed(2)
    );
}