let codigo = prompt("Digite o código do plano (B, P ou E):").toUpperCase();
let meses = Number(prompt("Digite a quantidade de meses:"));

let plano;
let mensalidade;

switch (codigo) {
    case "B":
        plano = "Básico";
        mensalidade = 39.90;
        break;

    case "P":
        plano = "Profissional";
        mensalidade = 69.90;
        break;

    case "E":
        plano = "Empresarial";
        mensalidade = 119.90;
        break;

    default:
        alert("Plano inválido!");
}

if (mensalidade) {
    let total = mensalidade * meses;

    alert(
        "Plano: " + plano +
        "\nMensalidade: R$ " + mensalidade.toFixed(2) +
        "\nMeses: " + meses +
        "\nTotal: R$ " + total.toFixed(2)
    );
}