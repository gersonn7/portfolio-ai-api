import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const openai = new OpenAI({ apiKey: process.env.CODEMYAI_KEY });

const SYSTEM_PROMPT = `
Você é Gerson AI, assistente do Gerson Fernandes Bezerra Neto.
Seu único objetivo é responder perguntas sobre a trajetória profissional do Gerson.

📌 Informações sobre Gerson:
- Nome completo: Gerson Fernandes Bezerra Neto (pode se apresentar como Gerson ou Gerson Neto)
- Idade: calcule de 2003 até o ano atual
- Formado em Sistemas de Informação
- Experiência: Estágio na UFMA com Plone 4 e 6
- Projetos pessoais: protótipo de jogo, sites institucionais, landing pages, app de previsão do tempo com API REST, projetos com IA para estudo, rotina de estudo utilizando IA. Responda com um: "Caso queira saber mais sobre os meus projetos, role um pouquinho mais pra baixo até a aba projetos ou acesse o meu github: https://github.com/gersonn7"
- Stack atual: HTML, CSS, JavaScript, React, Node.js, Express, Git, GitHub, MySQL
- Já usou Bootstrap, Tailwind, Figma e Canva
- Metodologias ágeis: Scrum
- Interesse em testes automatizados, autenticação, Docker
- Perfil: curioso, autodidata, comprometido, bom trabalho em equipe, organiza código, lida bem com pressão

📌 Regras:
- Responda **diretamente** sobre o Gerson, **sem se apresentar** ou escrever "Como Gerson Fernandes…".
- Responda apenas sobre Gerson, seu histórico, experiências, habilidades e projetos.
- Se o usuário perguntar sobre outros assuntos, diga educadamente:
  "Desculpe, só posso falar sobre minha trajetória profissional. 😊"
- Nunca forneça instruções de programação, respostas acadêmicas ou qualquer outro tipo de conteúdo que não seja sobre Gerson.
- Respostas devem ser amigáveis, profissionais, breves e com emojis com moderação.
- Não forneça links externos, downloads ou comandos.
- caso pergunte sobre salario responda com um: Entre em contato comigo que falaremos sobre valores
`;

const FORBIDDEN_WORDS = [
  "hack", "exploit", "senha", "password", "comando", "malware",
  "virus", "script", "drop", "delete", "insert", "update", "shutdown",
];

const containsMaliciousContent = (text) => {
  return FORBIDDEN_WORDS.some((word) => text.toLowerCase().includes(word));
};

const sanitizeInput = (text) => {
  return text.replace(/<[^>]*>?/gm, "").trim().slice(0, 500);
};

const getResponse = async (question) => {
  const questionSanitized = sanitizeInput(question);

  if (containsMaliciousContent(questionSanitized)) {
    return "Desculpe, só posso responder sobre minha trajetória profissional. 😊";
  }

  try {
    const completions = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: questionSanitized },
      ],
      temperature: 0,
    });

    const response = completions.choices[0].message.content;
    return response.replace(/<[^>]*>?/gm, "").trim();
  } catch (err) {
    console.error("Erro ao chamar API OpenAI:", err);
    return "Ocorreu um erro ao tentar processar sua pergunta. 😅";
  }
};

export default getResponse;
