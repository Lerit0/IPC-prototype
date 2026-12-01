# Triagem+ — High-fidelity prototype

Clickable hi-fi prototype of Triagem+ (IPC 2026/27, Group 1).

- **First Iteration features:** Autonomous referral to the ED, Symptom Knowledge Center, Step-by-step (adaptive) questionnaire.
- **Features added from the Final Report's proposed functionalities:**
  - **Voice assistant** triage
  - **History** of past triages, with a **1–7 rating**
  - **Clinical data** from the SNS record (read-only), reused in every triage
  - **FAQ** and **About** pages in Perfil
  - **Onboarding tutorial**
  - **Accessibility settings**

## Run

```bash
npm install
npm run dev        # http://localhost:5173, also exposed on the LAN for testing on a real phone
npm run build      # static build in dist/
```

On a laptop the app is shown inside a phone frame. On a phone (≤ 520 px wide) it fills the screen.
Reload the page to reset a participant's session: history, clinical data and ratings go back to the seed data, and the tutorial shows again. Language, text size and auto read-aloud are remembered per device.

## Test scenarios (inputs that drive each path)

All "AI" behaviour is deterministic, so every participant sees the same result for the same input.

| Usability task | How to reach it | Expected path |
|---|---|---|
| ED – Task 1 (own means → GPS) | Triage: "Dói-me muito o ouvido direito desde ontem e tenho febre", breathing *Não*, pain ≥ 7 | Result → **Vou pelos meus meios** → **Abrir no GPS** (2 taps) |
| ED – Task 2 (transport → ETA) | Same triage | Result → **Preciso de transporte** → **Confirmar pedido** → ETA shown (2 taps) |
| Symptom Knowledge Center | Sintomas: "Dói-me a garganta e tenho febre desde ontem" | Causas prováveis → Amigdalite (detail) → next step |
| Questionnaire (full) | Any description → essential questions (*Anterior* goes back a question) → AI questions → review → *Enviar triagem* → confirm *Sim, enviar triagem* | One of the 4 outcomes. Afterwards the answers are locked: going back to the questions or review opens the result |
| Voice assistant (full) | Home → **Falar com o assistente**. Say or type the ear sentence → *Sim, está certo* → *Não* → *8* → fever *Sim, até 38,5 °C* → *Sim, está correto* → answer the ear questions → *Enviar triagem* → *Sim, enviar* | ED referral. When the browser has no speech recognition, the mic “hears” a scripted answer that follows this path |
| History | Histórico → **19 de agosto** (otite) | Hospital de São João, own means, admission code |
| Rate a triage | Home card “Como correu a triagem de 12 de outubro?” | 1–7 scale → *Enviar avaliação* → thank-you |
| Clinical data | Perfil → Dados clínicos | Read-only data from the SNS record (Lisinopril, hypertension); *Algum dado está errado?* explains it is corrected by the family doctor. The same data appears in the triage question “Os seus dados de saúde estão atualizados?” and in the assistant |
| Report | Any result screen → **Ver sintomas e relatório** | Expands the report: number and time, complaint with the recognised symptoms, vitals, every answer, clinical data and method |
| Calls | Any 112 / SNS 24 button | Confirmation screen (*Ligar 112* / *Cancelar*) before the simulated call |
| FAQ / About | Perfil → *Perguntas frequentes* / *Sobre o Triagem+* | Collapsible questions by topic / app description and version |
| Settings | Perfil → Tamanho do texto (largest) + *Ler as perguntas em voz alta* | Questions are read aloud automatically |

Extreme / edge conditions:

| Condition | Input |
|---|---|
| Red flag in Sintomas | "dor no peito", "falta de ar", "desmaio" → serious-symptoms screen (no causes) |
| Red flag in triage | Same words in "O que está a sentir?" → straight to the 112 outcome |
| Breathing difficulty | Answer *Sim* to "Tem dificuldade em respirar?" → 112 outcome (rest skipped) |
| Uncertain user | Answer *Não sei* to 3+ questions → health professional call-back |
| Mild case | "nariz entupido e tosse", low pain, no fever → self-care |
| Misread symptom | Remove a chip with × on the results screen; causes update live |
| Not understood | Text with no known symptom → inline error + common-symptom chips |
| Accessibility | **Aa** cycles 3 text sizes; 🔊 reads the screen aloud; **EN/PT** in the Home header |
| Voice input | "Falar em vez de escrever" uses the browser's speech recognition, or a simulated transcript if unavailable |
| Assistant doesn't understand | Type/say something unrelated (“blablabla”) to a question → “Desculpe, não percebi…” listing the possible answers; a second miss explains the question again. Quick-reply chips stay |
| Assistant requests | “repita”, “não percebi”, “voltar atrás” / *Corrigir a resposta anterior*, “quero mudar a febre”, “quanto falta?”, “quero falar com um enfermeiro”, “é grave?” | Repeats, explains, reopens the previous / named question, says how many are left, offers SNS 24, reassures |
| Assistant, several answers at once | Pain question: “é uma dor forte e tenho 39 de febre desde ontem” | Pain 7, fever and onset noted, those questions skipped |
| Assistant, adding a symptom | At “Está certo?”: “sim, e também tenho tosse” | Adds cough and asks again |
| Assistant, symptoms not recognised | Description with no known symptom → asked to rephrase, with an example |
| Red flag to the assistant | “dor no peito” as the description, or in an open answer → urgent message → 112 outcome |
| Breathing difficulty (assistant) | *Sim* to the breathing question → 112 outcome |
| Changing method mid-way | **Mudar para questionário** in the assistant → continues at the first unanswered question with the answers kept |
| Health data changed | Assistant/questionnaire history question → *Algo mudou* → asks what changed |
| Negated symptoms | Sintomas: “não tenho febre, mas dói-me a barriga e estou enjoado há 2 dias” → fever left out, 2 days detected |
| Typos | “dor de garganata e diarrea” → still recognised |
| Mic blocked / no speech API | Keyboard button (*Escrever*) or the chips; the mic falls back to a scripted answer |
| New user | Tutorial at launch (each reload); *Saltar* on every slide; replay in Perfil → *Ver o tutorial* |

Safety: **no button ever dials a real number.** 112 and SNS 24 open a simulated call screen, after a confirmation step.

## Design decisions (from the design reviews)

- **Brand:** original "Triagem+" identity; deep teal (#0E6B78) primary, so it doesn't imitate SNS branding.
- **Type:** Atkinson Hyperlegible (designed for low-vision readers; visual difficulty was the most reported accessibility need).
- **Priority colours follow the Manchester triage scale** used on Portuguese ED wristbands: 112 = red, ED referral = orange, professional call = yellow, self-care = green.
- **Questionnaire:** one question per screen with an explicit *Continuar* (no auto-advance); two-phase progress bar instead of "x of y" (the AI question count isn't known in advance); purple AI label on every generated question; answers pre-filled from the description or clinical history are flagged as such; a mandatory **review** step and a confirmation before sending, because a submitted triage can no longer be changed; until then every answer can be changed (*Anterior* button, pencils in the review).
- **Result:** AI analysis label plus confidence in words, % and bar.
- **ED referral:** hospital and "report already sent" sit in the priority card, so the transport decision is above the fold; a warning about driving; the triage summary is collapsed so it doesn't compete with the main action.
- **Transport:** pick-up address confirmation, then a live ETA (accelerated for tests: 1 min = 5 s), status timeline, moving ambulance on the map and a "while you wait" checklist.
- **Admission code:** large code only (no QR) with a read-aloud option.
- **112 outcome:** one large *Ligar 112* button. No automatic call: every 112 / SNS 24 call asks for confirmation first.
- **Result report:** “Ver sintomas e relatório” expands the full report the hospital / professional received.
- **Symptom Knowledge Center:** top 3 causes with match dots; "talk to the assistant" opens a placeholder (voice assistant not in this iteration); leaving the serious-symptoms screen to read causes requires confirmation.
- **Home:** generic greeting; emergency contacts (112 / SNS 24) at the bottom. The last-triage card comes from the history. Today's triage reopens its live result, and older ones open their history entry.
- **Navigation:** 5 tabs (Início · Sintomas · **Triagem** · Histórico · Perfil), so every section is one visible tap away. Triagem, the main task, is in the middle as a raised button and is the only solid brand colour in the bar (the active tab uses a soft tint). Tab labels keep a fixed size so the bar holds at the largest text setting.
- **Voice assistant:**
  - Chat with captions: every spoken message is also written, with 🔊 to replay it. This helps users with hearing difficulties, like the Alberto persona.
  - Same questions, answers, review and outcomes as the questionnaire, so neither method is less effective (report requirement).
  - Three ways to answer: speak (big mic), tap a quick-reply chip, or type.
  - It confirms what it understood before asking anything, which is the same misreading safeguard as the Sintomas chips.
  - It states answers it already knows (e.g. when the symptoms started) instead of asking for them.
  - It reacts to each answer (“Lamento, 8 em 10 é uma dor forte”), shows a typing indicator, picks up several answers from one sentence, ignores symptoms the person denies, and understands requests: repeat, explain, go back / change a named answer, how much is left, talk to a nurse.
  - It asks for confirmation before sending; answers can be corrected until then.
  - Purple AI label on the conversation and on generated questions.
  - The assistant's voice can be turned off.
  - “Mudar para questionário” switches method without losing answers.
  - Entry points stay secondary to the questionnaire (58 % preferred it vs 32 %): an outlined button on Home, a link on the Describe screen, and the existing button in Sintomas.
- **History:** each entry shows its date, condition, Manchester priority, method (questionnaire / voice) and rating status. The detail shows the AI result with confidence, what happened (hospital, transport, admission code), all answers, a simulated “share report”, and the rating.
- **Rating:** 1–7, the same scale as the SEQ, with the labels “Muito má” and “Muito boa” and an optional comment. It is invited from a Home card for the newest unrated triage.
- **Clinical data:** the list of conditions, medication and allergies comes from the SNS health record (the app belongs to the SNS), so it is read-only: no manual entry. It is used in every triage (“you don't need to type them again”); changes are reported in the triage's *Algo mudou* answer.
- **Onboarding:** 4 skippable slides:
  - Language and text size, chosen on the first screen.
  - How triage works and its 4 colour-coded outcomes.
  - Symptom search.
  - Emergency contacts, plus how AI content is marked.

  The tutorial is in-memory, so every new participant sees it.
- **Settings (Perfil):** language and text size use segmented controls that show every option (unlike the cycling Aa button). Auto read-aloud is a switch. The same 112 / SNS 24 buttons appear as on Home.

## Proposed usability tasks for the new features

These follow the report's format (ISO 9241-11, SEQ 1–7). The targets are suggestions and need confirming before the study.

| Feature | Task | Effectiveness | Efficiency | Satisfaction |
|---|---|---|---|---|
| Voice assistant | Do the triage by talking to the assistant (ear-pain scenario) until the result shows | ≥ 80 % success, ≤ 1 error | < 4 min | SEQ ≥ 5 |
| History | Find the August triage and say which hospital you were sent to | ≥ 90 %, ≤ 0.5 errors | < 45 s | SEQ ≥ 6 |
| Clinical data | Find which medication is on your record, then start a triage and check it appears | ≥ 85 %, ≤ 0.7 errors | < 1.5 min | SEQ ≥ 5.5 |
| Rating | Rate your last triage | ≥ 90 % | < 30 s | SEQ ≥ 6 |
| Accessibility | Set the largest text size and turn on automatic reading of questions | ≥ 90 % | < 45 s | SEQ ≥ 6 |

For the assistant, also log how often participants say something it doesn't understand, and how often they switch to the chips or keyboard. This is the most likely source of errors.

## Structure

```
src/
  context/   SettingsContext (language, text size, auto read-aloud, tutorial), SessionContext (search, triage,
             history, ratings, clinical data)
  data/      symptoms.js (curated DB + parser with negation and typo tolerance), questions.js (question bank + routing), referral.js,
             assistant.js (reply matching, intents, acknowledgements + scripted mic answers), history.js (seed triages + clinical data),
             outcomes.js, format.js
  i18n/      pt.js, en.js
  components/ shared UI (header, nav, chips, sheets, progress, map, badges…)
  screens/   home/, onboarding/, symptoms/, triage/, assistant/, outcomes/, history/, profile/, call/
  theme/     tokens.css (design tokens), global.css
```
