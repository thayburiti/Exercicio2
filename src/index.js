let nome = "Joana"
let idade = 16
let categoria = ""
if (idade < 12)
    categoria = "criança"
else if ((idade >= 12) && (idade <= 17))
    categoria = "adolescente"
else if ((idade >= 18) && (idade <= 59))
    categoria = "adulto"
else if (idade >= 60)
    categoria = "idoso"
let mensagem = (`O(a) ${nome} tem ${idade} anos, por isso entra na categoria de ${categoria}.`)
console.log(mensagem)