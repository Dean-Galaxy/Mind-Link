# Implementation Plan: Mind Link (Project Code: TreeHole v2)

This plan follows an **Agile/Iterative** approach. We will build the foundation first, then the core "Fog" experience, followed by the "Evolution" mechanics, and finally the "Awakened" state features (Voice/Energy).

## Phase 1: Foundation & Infrastructure

**Goal:** Initialize the project, set up the development environment, and establish the database connection.

### Task 1.1: Project Initialization & Environment Setup

**Context:** We need a clean slate using Uni-app with Vue 3 + TypeScript. This ensures cross-platform compatibility (specifically targeting WeChat Mini Program) and type safety.
**Dependencies:** None

* [x] **1.1.1** Install HBuilderX or VS Code with Uni-app plugins.
* [x] **1.1.2** Create a new Uni-app project using the **Vue 3 + TypeScript** template.
* [x] **1.1.3** Configure `manifest.json` for WeChat Mini Program (AppID setup).
* [x] **1.1.4** Set up the directory structure:
* `/cloudfunctions`: For WeChat Cloud Functions.
* `/src/components`: For Vue components.
* `/src/store`: For Pinia state management.
* `/src/utils`: For helper functions.


* [ ] **1.1.5** Initialize Git repository and make the first commit. (Note: Requires manual setup due to permissions)

### Task 1.2: WeChat CloudBase Setup

**Context:** The app relies on Serverless Cloud Functions and a NoSQL DB.
**Dependencies:** [1.1]

* [ ] **1.2.1** Log in to WeChat Developer Tools and activate "Cloud Development" (CloudBase). (Note: Requires manual setup in WeChat Developer Tools)
* [ ] **1.2.2** Create a new Cloud Environment ID. (Note: Requires manual setup in WeChat Developer Tools)
* [x] **1.2.3** Configure the local project to point to the cloud environment in `project.config.json`.
* [x] **1.2.4** Create a simple "Hello World" cloud function (`test_connection`) to verify the frontend can call the backend.

### Task 1.3: Database Schema Initialization

**Context:** We need to define the collections based on the PRD to store user data and logs.
**Dependencies:** [1.2]

* [ ] **1.3.1** Create the `users` collection in the Cloud Console. (Note: Requires manual setup in Cloud Console)
* Index: `_openid` (Unique).


* [ ] **1.3.2** Create the `chat_history` collection. (Note: Requires manual setup in Cloud Console)
* Index: `user_openid`, `created_at`.


* [x] **1.3.3** Create a `db_init` script or document the schema JSON for future reference.

---

## Phase 2: The Fog (Core UI & Chat)

**Goal:** Build the visual identity (Fog) and the text chat capability using the LLM.

### Task 2.1: Global Visual Style (Modern Healing)

**Context:** Implement the Morandi color palette and global SCSS variables to ensure visual consistency.
**Dependencies:** [1.1]

* [x] **2.1.1** Create `variable.scss`. Define colors: Sage Green (`#9CAF88`), Warm Beige (`#FDFBF7`), Dark Taupe (`#4A4A4A`), Fog Blue (`#B0C4DE`).
* [x] **2.1.2** Set up global font sizes and spacing variables.
* [x] **2.1.3** Create a `App.vue` style block to apply the Warm Beige background globally.

### Task 2.2: The "Fog" Animation Component

**Context:** The central visual element. It needs to breathe and change colors.
**Dependencies:** [2.1]

* [x] **2.2.1** Create `components/FogContainer/FogContainer.vue`.
* [x] **2.2.2** Implement the "Breathing" animation using CSS `@keyframes` (scaling transform).
* [x] **2.2.3** Implement the "Blur" effect using `backdrop-filter: blur()` and radial gradients.
* [x] **2.2.4** Add a prop `mood` (e.g., 'calm', 'sad', 'happy') that changes the gradient colors via CSS classes.

### Task 2.3: Chat Interface Layout

**Context:** The "Paper-like" UI where the chat happens.
**Dependencies:** [2.2]

* [x] **2.3.1** Create `pages/index/index.vue`.
* [x] **2.3.2** Import and place `FogContainer` as the background layer (z-index low).
* [x] **2.3.3** Create a `ScrollView` area for chat messages (middle layer).
* [x] **2.3.4** Create a fixed bottom `InputBar` component.
* Include: Textarea (auto-height), Send Button.
* *Note: Hide Voice button for now (locked state).*



### Task 2.4: Moonshot AI Integration (Backend)

**Context:** Connect to the LLM. We need a cloud function to hide the API Key.
**Dependencies:** [1.2]

* [ ] **2.4.1** Get the Moonshot API Key. (Note: Requires manual setup - add API key to cloud function config)
* [x] **2.4.2** Create cloud function `chat_agent`.
* [x] **2.4.3** Implement Node.js code to call Moonshot API compatible with OpenAI SDK.
* [x] **2.4.4** Implement "Streaming" response support (if WeChat Cloud allows direct streaming, otherwise fallback to block response for MVP Sprint 1, or use SSE).
* *Decision:* For MVP stability, use standard `await` response first, optimize to stream later if time permits.



### Task 2.5: Connecting Chat Loop

**Context:** Wire the UI to the Backend.
**Dependencies:** [2.3, 2.4]

* [x] **2.5.1** Implement `sendMessage` function in frontend.
* [x] **2.5.2** Optimistic UI: Display user message immediately.
* [x] **2.5.3** Call `chat_agent` cloud function.
* [x] **2.5.4** Display "Thinking..." indicator (e.g., Fog pulses faster).
* [x] **2.5.5** Render AI response in a "Cloud Bubble" style component (`MessageBubble.vue`).

### Task 2.6: Safety & Risk Control (SOS Card)

**Context:** Essential PRD requirement. Intercept high-risk keywords.
**Dependencies:** [2.5]

* [x] **2.6.1** Create `components/SOSCard/SOSCard.vue` (Red/Coral color, Help text, Call button).
* [x] **2.6.2** Update `chat_agent` cloud function: Add a `keyword_check` step before calling LLM.
* [x] **2.6.3** If risk detected: Return specific flag `risk: true`.
* [x] **2.6.4** Frontend: If `risk: true`, prevent AI text render and show `SOSCard`.

---

## Phase 3: The Evolution (Logic & Resonance)

**Goal:** Implement the "Tamagotchi" mechanic where the AI evolves from Fog to Avatar.

### Task 3.1: Resonance Logic (The Engine)

**Context:** We need to track how close the user is to "Awakening" the AI.
**Dependencies:** [1.3, 2.5]

* [x] **3.1.1** Update `users` schema: Add `resonance_score` (0-100) and `tags` array. (Already in schema)
* [x] **3.1.2** Create cloud function `analyst_agent` (Async trigger).
* [x] **3.1.3** Logic: Trigger `analyst_agent` after every 3 user messages.
* [x] **3.1.4** Logic: Analyze sentiment/topics and update `tags` (e.g., "needs_warmth", "rational"). Increment `resonance_score`.

### Task 3.2: Resonance UI

**Context:** Visual feedback for the evolution.
**Dependencies:** [3.1]

* [x] **3.2.1** Create `components/ResonanceBar/ResonanceBar.vue`.
* [x] **3.2.2** Place at the top of `pages/index/index.vue`.
* [x] **3.2.3** Bind width to `user.resonance_score`.

### Task 3.3: The Awakening Logic

**Context:** Handling the 100% score event.
**Dependencies:** [3.1]

* [x] **3.3.1** Define 3 Avatar Presets in Frontend (JSON config: Image URL, Name, Personality Prompt).
* Type A: Healer (Warm).
* Type B: Logic (Cool).
* Type C: Companion (Cute).


* [x] **3.3.2** Backend `analyst_agent`: When score >= 100, calculate the "Best Match" based on tags.
* [x] **3.3.3** Update `user` DB: Set `state` to 'awakened' and `assigned_avatar_id`.

### Task 3.4: The Reveal Animation

**Context:** The "Ah-ha" moment.
**Dependencies:** [3.3, 2.2]

* [x] **3.4.1** Create `components/AwakeningModal/AwakeningModal.vue`.
* [x] **3.4.2** Frontend Logic: Listen for `state` change. If `foggy` -> `awakened`, trigger animation.
* [x] **3.4.3** Animation Sequence: Fog swirls violently -> Flash White -> Fade out Fog -> Fade in Avatar Image.

---

## Phase 4: Awakened State (Voice & Energy)

**Goal:** Enable the features that unlock after the AI takes form.

### Task 4.1: Energy System (Backend)

**Context:** Monetization foundation.
**Dependencies:** [1.3]

* [ ] **4.1.1** Update `users` schema: Add `energy_point`.
* [ ] **4.1.2** Create cloud function `deduct_energy`.
* [ ] **4.1.3** Logic: Text = 0 cost, Voice = 10 cost. Check balance before processing.

### Task 4.2: Voice Input (Frontend)

**Context:** "Push-to-Talk" interface.
**Dependencies:** [2.3]

* [ ] **4.2.1** Unlock the Voice Icon in `InputBar` if `user.state === 'awakened'`.
* [ ] **4.2.2** Implement `wx.getRecorderManager`.
* [ ] **4.2.3** Handle events: `onStart` (Show recording UI), `onStop` (Get temp file path).

### Task 4.3: Audio Pipeline (Backend)

**Context:** Convert Voice -> Text -> AI -> Text -> Voice.
**Dependencies:** [4.2, 2.4]

* [ ] **4.3.1** Create cloud function `voice_agent`.
* [ ] **4.3.2** Step 1: Call WeChat Cloud/3rd Party ASR (Speech-to-Text).
* [ ] **4.3.3** Step 2: Call Moonshot AI (Reuse prompts from `chat_agent`).
* [ ] **4.3.4** Step 3: Call TTS (Text-to-Speech) API.
* [ ] **4.3.5** Return Audio URL and Text to frontend.

### Task 4.4: Audio Playback (Frontend)

**Context:** Playing the AI's reply.
**Dependencies:** [4.3]

* [ ] **4.4.1** Update `MessageBubble.vue` to support Audio type.
* [ ] **4.4.2** Implement `wx.createInnerAudioContext` to play the returned Audio URL.

---

## Phase 5: Polish & Economy

**Goal:** Add the "Shop" and finalize for release.

### Task 5.1: Store UI

**Context:** Where users spend money/see skins.
**Dependencies:** [3.3]

* [ ] **5.1.1** Create `pages/store/store.vue`.
* [ ] **5.1.2** Create `SkinCard` component.
* [ ] **5.1.3** Implement "Preview" logic (Change Avatar image temporarily).

### Task 5.2: VIP & Payment Logic (Mock/Simulated for MVP)

**Context:** Since actual payment requires business verification, we implement the logic skeleton.
**Dependencies:** [5.1]

* [ ] **5.2.1** Create a "Recharge Energy" modal.
* [ ] **5.2.2** Create a "Switch Avatar" button in Store (Disabled for non-VIP).
* [ ] **5.2.3** Implement `switch_avatar` cloud function (Check `is_vip` flag).

### Task 5.3: User Onboarding & Login

**Context:** Simple entry point.
**Dependencies:** [1.1]

* [ ] **5.3.1** Implement `wx.login` logic in `App.vue`.
* [ ] **5.3.2** Create or Get user in `users` DB on launch.
* [ ] **5.3.3** Initialize LocalStorage with user state (Energy, Resonance).

### Task 5.4: Final Polish

**Context:** UX improvements.
**Dependencies:** [All previous]

* [ ] **5.4.1** Add "Typewriter" effect to text messages (progressive rendering).
* [ ] **5.4.2** Refine Fog CSS (ensure smooth performance on device).
* [ ] **5.4.3** Verify Safety/SOS card trigger one last time.
* [ ] **5.4.4** Upload and Deploy Cloud Functions.