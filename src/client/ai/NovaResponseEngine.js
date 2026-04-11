// NOVA Response Engine
// Provides askNova(query) with typewriter effect, blinking cursor, and speech integration

const responses = {
  'What is the core threat from Orion Financial?': 'Orion is not a broad competitor — it is a surgical one. In Digital Lending, Orion already leads Helios at $1.4B vs $0.8B. In Payments, $0.8B vs $0.4B. These are the two highest-growth segments in digital banking. Orion NNACV is accelerating at 3.3x the Helios rate. The threat is not Orion current size. It is the trajectory.',
  'What is the financial impact of acquiring Orion?': 'Post-acquisition revenue reaches $7.9B in 2027, growing to $11.6B by 2031 — versus a standalone trajectory of $9.0B. The acquisition generates $2.6B in additional annual revenue by 2031. CAGR lifts from 6.0% standalone to 10.1% post-acquisition.',
  'What are the top risks of this acquisition?': 'Four risk items identified. AI Model Governance rated HIGH — 90-day remediation via AI Control Tower. Cybersecurity integration required, 60 days. Three vendor contracts need renegotiation, 45 days. Regulatory filings in two EU markets, 30 days. No deal blockers. All workstreams run in parallel from Day 1.',
  'What happens if we delay by 6 months?': 'Delay is not a neutral option. It carries a quantified cost: $380M in additional acquisition premium as Orion grows, $480M additional NNACV for Orion in that window, and two enterprise clients showing elevated churn risk. The longer you wait, the more expensive and difficult the acquisition becomes.',
  'What is the recommended decision?': 'Acquire Orion Financial. Every function confirms: Strategy identifies structural competitive threat, Finance models $2.6B uplift, Risk finds no deal blockers, Legal clears for 30 days, Operations plans 120-day integration. The decision cycle: 72 hours.'
};

let typewriterTimeout = null;
let typewriterIndex = 0;
let typewriterActive = false;

function stopTypewriter() {
  if (typewriterTimeout) clearTimeout(typewriterTimeout);
  typewriterActive = false;
}

function speakText(text) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utter = new window.SpeechSynthesisUtterance(text);
  utter.rate = 1.08;
  utter.pitch = 1.12;
  utter.volume = 1.0;
  window.speechSynthesis.speak(utter);
}

function askNova(query) {
  stopTypewriter();
  const q = query.toLowerCase();
  let answer = null;
  for (const key of Object.keys(responses)) {
    const keyword = key.split(' ')[0].toLowerCase();
    if (q.includes(keyword)) {
      answer = responses[key];
      break;
    }
  }
  if (!answer) answer = 'Processing query across all domain agents...';
  const responseTextEl = document.getElementById('responseText');
  if (!responseTextEl) return;
  let i = 0;
  typewriterActive = true;
  responseTextEl.innerHTML = '';
  function typeChar() {
    if (!typewriterActive) return;
    responseTextEl.innerHTML = answer.slice(0, i) + '<span class="blinking-cursor">|</span>';
    if (i < answer.length) {
      i++;
      typewriterTimeout = setTimeout(typeChar, 18);
    } else {
      responseTextEl.innerHTML = answer;
      typewriterActive = false;
    }
  }
  typeChar();
  speakText(answer);
}

window.askNova = askNova;
window.stopTypewriter = stopTypewriter;
