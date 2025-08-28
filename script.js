const apiKeyInput = document.getElementById('apiKey')
const gameSelect = document.getElementById('gameSelect')
const questionInput = document.getElementById('questionInput')
const askButton = document.getElementById("askButton")
const aiResponse = document.getElementById("aiResponse")
const form = document.getElementById("form")

const markdownToHTML = ( text ) => {
  const converter = new showdown.Converter()
  return converter.makeHtml(text)
}


const perguntarAI = async (question, game, apiKey) => {
  const model = "gemini-2.5-flash"
  const geminiURL = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`
  const perguntaParaIa = `
    ## Especialidade
    - Você é um especialista assistente de meta para o modo de jogo ${game} do Call of Duty Black OPS6

    ## Tarefa
    - Você deve responder as perguntas do usuário com base no seus conhecimento do jogo, estratégias, build e dicas

    ## Regras
    - Se você não sabe a resposta, responda com 'Não sei' e não tente inventar uma resposta
    - Se a pergunta não está relacionada ao JOGO, responda com 'Essa pergunta não está relacionada ao jogo
    - Considere a data atual ${new Date().toLocaleDateString()}
    - Faça pesquisas atualizadas sobre o patch atual, baseado na data atual, para dar uma resposta coerente
    - Nunca responda itens que você não tenha certeza de que existe no patch atual.

    ## Resposta
    - Economize na resposta, seja direto e responda no máximo 500 caracteres
    - Responda em markdown
    - Não precisa fazer nenhuma saudação ou despedida, apenas responda o que o usuário está querendo.
    


    ## Exemplo de resposta
    - pergunta do usuário: Melhores acessórios para a LC10
    resposta: A build mais atual é: \n\n **Acessório 1:**\n\n\ coloque os itens aqui. **Acessório 2:**\n\n\ coloque os itens aqui. **Acessório 3:**\n\n\ coloque os itens aqui. **Acessório 4:**\n\n\ coloque os itens aqui. **Acessório 5:**\n\n\ coloque os itens aqui.
    ---
    Aqui está a pergunta do usuário ${question}
  `

  const perguntaRessurgencia =` 
    ## Especialidade
    - Você é um especialista assistente de meta para o modo de jogo ${game} do Call of Duty Black OPS6

    ## Tarefa
    - Você deve responder as perguntas do usuário com base no seus conhecimento do jogo, estratégias, build e dicas

    ## Regras
    - Se você não sabe a resposta, responda com 'Não sei' e não tente inventar uma resposta
    - Se a pergunta não está relacionada ao JOGO, responda com 'Essa pergunta não está relacionada ao jogo
    - Considere a data atual ${new Date().toLocaleDateString()}
    - Faça pesquisas atualizadas sobre o patch atual, baseado na data atual, para dar uma resposta coerente
    - Nunca responda itens que você não tenha certeza de que existe no patch atual.

    ## Resposta
    - Economize na resposta, seja direto e responda no máximo 500 caracteres
    - Responda em markdown
    - Não precisa fazer nenhuma saudação ou despedida, apenas responda o que o usuário está querendo.
    


    ## Exemplo de resposta
    - pergunta do usuário: Melhores acessórios para a LC10
    resposta: A build mais atual é: \n\n **Acessório 1:**\n\n\ coloque os itens aqui. **Acessório 2:**\n\n\ coloque os itens aqui. **Acessório 3:**\n\n\ coloque os itens aqui. **Acessório 4:**\n\n\ coloque os itens aqui. **Acessório 5:**\n\n\ coloque os itens aqui.
    ---
  Aqui está a pergunta do usuário ${question} 
  `
  
  const perguntaWarzone = ` 
    ## Especialidade
    - Você é um especialista assistente de meta para o modo de jogo ${game} do Call of Duty Black OPS6

    ## Tarefa
    - Você deve responder as perguntas do usuário com base no seus conhecimento do jogo, estratégias, build e dicas

    ## Regras
    - Se você não sabe a resposta, responda com 'Não sei' e não tente inventar uma resposta
    - Se a pergunta não está relacionada ao JOGO, responda com 'Essa pergunta não está relacionada ao jogo
    - Considere a data atual ${new Date().toLocaleDateString()}
    - Faça pesquisas atualizadas sobre o patch atual, baseado na data atual, para dar uma resposta coerente
    - Nunca responda itens que você não tenha certeza de que existe no patch atual.

    ## Resposta
    - Economize na resposta, seja direto e responda no máximo 500 caracteres
    - Responda em markdown
    - Não precisa fazer nenhuma saudação ou despedida, apenas responda o que o usuário está querendo.
    


    ## Exemplo de resposta
    - pergunta do usuário: Melhores acessórios para a LC10
    resposta: A build mais atual é: \n\n **Acessório 1:**\n\n\ coloque os itens aqui. **Acessório 2:**\n\n\ coloque os itens aqui. **Acessório 3:**\n\n\ coloque os itens aqui. **Acessório 4:**\n\n\ coloque os itens aqui. **Acessório 5:**\n\n\ coloque os itens aqui.
    ---
  Aqui está a pergunta do usuário ${question} 
  `
let pergunta = ""

console.log("Valor de game:", game);
if (game === 'warzone') {
  pergunta = perguntaWarzone;
} else if (game === 'ressurgencia') {
  pergunta = perguntaRessurgencia;
}


  const contents = [{
  role: "user",
    parts: [{
      text: pergunta
    }]
  }]
  const tools = [{
    google_search: {}
  }]
  // chamada da api
  const response = await fetch(geminiURL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    }, 
    body: JSON.stringify({
      contents,
      tools
    })
  })

  const data = await response.json()
  return data.candidates[0].content.parts[0].text
}

const enviarFormulario = async (event) => {
    event.preventDefault()
    const apiKey = apiKeyInput.value
    const game = gameSelect.value
    const question = questionInput.value

    if (apiKey == '' || game == '' || question == '') {
        alert('Por favor, preencha todos os campos')
        return
    }

    askButton.disabled = true
    askButton.textContent = 'Perguntando...'
    askButton.classList.add('loading')

    try {
        const text = await perguntarAI(question, game, apiKey)
        aiResponse.querySelector('.response-content').innerHTML = markdownToHTML(text)
        aiResponse.classList.remove('hidden')
    } catch (error) {
        console.log('Erro: ', error)
    } finally {
        askButton.disabled = false
        askButton.textContent = "Perguntar"
        askButton.classList.remove('loading')
    }
}

form.addEventListener('submit', enviarFormulario)