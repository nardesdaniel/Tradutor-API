const inputText = document.querySelector(".input-text")
const outputText = document.querySelector(".traducao")
const selectIdioma = document.querySelector(".idioma")

async function traduzir() {
    //console.log(inputText.value)
    outputText.textContent = ""

    const idiomaSelecionado = selectIdioma.value
    let codigoIdioma = ""

    if (idiomaSelecionado === "Alemão") {
        codigoIdioma = "de-DE"
    } else if (idiomaSelecionado === "Japonês") {
        codigoIdioma = "ja-JP"
    } else if (idiomaSelecionado === "Inglês") {
        codigoIdioma = "en-US"
    }

    const endereco = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(inputText.value)}&langpair=pt-BR|${codigoIdioma}`

    let resposta = await fetch(endereco, { method: 'GET' })

    let dados = await resposta.json()

    console.log(dados)

    outputText.textContent = dados.responseData.translatedText
}
let codificar = document.querySelector(".audio")

async function audio() {

    inputText.value = ""

    const recognition = new webkitSpeechRecognition();
    recognition.lang = 'pt-BR';
    recognition.onresult = (event) => {
        let texto = event.results[0][0].transcript;
        inputText.value = texto; 
        traduzir();
    };
    recognition.start();
}