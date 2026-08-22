const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
menuToggle?.addEventListener('click', () => { const isOpen = siteNav.classList.toggle('open'); menuToggle.setAttribute('aria-expanded', String(isOpen)); });
const prompts = {
  writing: ['Professional writing', 'I can shape a clear brief, email, proposal, or polished piece of writing. What are we making, and who is it for?'],
  tutor: ['Tutor AI', 'Tell me the topic, your current level, and whether you prefer an explanation, examples, or a quiz.'],
  research: ['Research AI', 'I can turn a big question into a research plan with keywords, source types, and a tidy structure. What would you like to investigate?'],
  questions: ['Ask anything', 'No question is too buttery. Ask for an explanation, comparison, definition, recommendation, or curious fact.'],
  presentation: ['Presentation builder', 'I can map your idea into a compelling slide-by-slide story. Share the topic, audience, and desired length.'],
  visual: ['Visual creator', 'Describe the image, mood, subject, colors, and format you need. I will turn the thought into a strong visual brief.'],
  global: ['Global communicator', 'I can make a message clear across cultures and contexts. Share the text, audience, and region.'],
  career: ['Career explorer', 'Tell me what you enjoy, what you are good at, and what kind of work-life you want.'],
  coding: ['Coding partner', 'Bring me a bug, feature, or code idea. Include the language and what you expected to happen.'],
  detective: ['Detective AI', 'Give me the clues and the question. I will separate observations from assumptions and build a careful line of reasoning.']
};
const output = document.querySelector('.chat-output');
const chatForm = document.querySelector('.chat-form');
let activePrompt = 'questions';
function showPrompt(key) { activePrompt = key; if (!output) return; output.innerHTML = `<strong>${prompts[key][0]}</strong><p>${prompts[key][1]}</p>`; document.querySelectorAll('.prompt-button').forEach((button) => button.classList.toggle('selected', button.dataset.prompt === key)); }
document.querySelectorAll('.prompt-button').forEach((button) => button.addEventListener('click', () => showPrompt(button.dataset.prompt)));
chatForm?.addEventListener('submit', (event) => { event.preventDefault(); const input = chatForm.querySelector('input'); const question = input.value.trim(); if (!question || !output) return; output.innerHTML = `<strong>ButterAI / ${prompts[activePrompt][0]}</strong><p>That is a good starting point. For <em>“${question}”</em>, I would begin by clarifying the goal, gathering the useful ingredients, and testing the simplest next step. Ask me to go deeper, make it practical, or change the format.</p>`; input.value = ''; });
if (output) showPrompt(activePrompt);
document.querySelector('form:not(.chat-form)')?.addEventListener('submit', (event) => { event.preventDefault(); const status = document.querySelector('.status'); if (status) status.textContent = 'Thanks. Your note is ready for the Atlas team.'; });
