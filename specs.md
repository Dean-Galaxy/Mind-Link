Here is the comprehensive **Product Requirement Document (PRD)** for **Mind Link**, compiled from our discussions. This document is designed to be the "source of truth" for development.

---

# Product Requirement Document: Mind Link (心智共鸣)

| Project Metadata | Details |
| --- | --- |
| **Project Name** | Mind Link (Project Code: TreeHole v2) |
| **Version** | MVP 1.0 |
| **Platform** | WeChat Mini Program (Extensible to App) |
| **Target Audience** | Gen Z, Young Adults seeking psychological comfort & gamified companionship |
| **Visual Style** | Modern Healing (Morandi colors, soft gradients, rounded UI) |
| **Status** | **Ready for Development** |

---

## 1. Project Overview

**Mind Link** is an AI-powered psychological companionship application that combines immediate emotional support with "Tamagotchi-style" relationship evolution.

Unlike traditional chatbots, Mind Link begins as a formless "mental fog." Through interaction, the AI analyzes the user's personality and needs, eventually "awakening" into a specific virtual avatar that best suits the user. This creates a unique sense of destiny and emotional investment.

**Core Value Proposition:**

* **Immediate Relief:** Instant, empathetic responses (Text & Voice) for moments of vulnerability.
* **Gamified Bonding:** The "Fog-to-Avatar" evolution mechanic drives retention.
* **Safe Space:** A non-judgmental environment with built-in crisis intervention.

---

## 2. Core Requirements

### 2.1 User Requirements

* **Instant Gratification:** Users expect immediate responses to their venting/questions.
* **Low Friction:** Easy input methods (voice/text) without complex setup.
* **Privacy:** Interactions must feel private and ephemeral (though memory is retained).
* **Visual Feedback:** Users need to see their impact on the AI (Resonance Bar progress, Fog color changes).

### 2.2 Business Requirements

* **Monetization (Freemium):**
* **Energy System:** Limits free usage (especially voice) to control API costs.
* **Skins/Cosmetics:** Primary revenue stream via purchasing avatar customizations.
* **VIP Subscription:** Unlocks advanced features (Energy cap, Avatar switching).


* **Retention:** The "Awakening" mechanism creates a sunk cost effect, encouraging users to stay to see who their AI becomes.
* **Cost Control:** Use "Push-to-Talk" for voice to minimize ASR/TTS costs compared to full-duplex calls.

---

## 3. Core Features

### 3.1 Chat System (The Core)

* **Instant Text:** Streaming text output (typewriter effect) to mimic thinking.
* **Push-to-Talk Voice:** User holds button -> records -> sends. AI replies with text + audio player.
* **Visual Context:**
* **Phase 1 (Fog):** A breathing, colored orb/fog that changes color based on sentiment analysis (e.g., Blue=Sad, Red=Angry, Green=Calm).
* **Phase 2 (Avatar):** A Live2D or static character standing in the center.



### 3.2 Evolution Mechanics

* **Resonance Meter:** A progress bar (0-100%). Fills based on interaction count and depth.
* **Dynamic Profiling:** Background analysis of user traits (Rational vs. Emotional, Dependent vs. Independent) to determine the final Avatar.
* **The Awakening:** At 100%, a cinematic transition reveals the assigned Avatar.

### 3.3 Economy & Shop

* **Energy System:**
* Text consumes 0 (or low) energy.
* Voice consumes high energy.
* Energy regenerates daily or via Ad-watch/Purchase.


* **Skin Store:** Users can buy outfits/backgrounds for their unlocked Avatar.
* **VIP:** Unlocks "Parallel Universe" (Switch Avatars freely).

### 3.4 Safety & Risk Control

* **Crisis Detection:** Real-time scanning of user input for self-harm keywords.
* **Intervention:**
* Stop Persona acting (if necessary).
* Display "SOS Card" with one-tap helpline dialing.
* *Note: No psychological analysis reports are generated to avoid medical liability.*



---

## 4. Core Components

### 4.1 Frontend Components (Vue3/Uni-app)

* **`FogContainer`:** CSS/Canvas animation component for the breathing blob.
* **`ChatStream`:** Handles WebSocket/SSE messages for typewriter text effect.
* **`VoiceRecorder`:** Handles permission, recording, and uploading to CloudBase.
* **`ResonanceBar`:** Visual indicator of relationship progress.

### 4.2 Backend Agents (LLM Orchestration)

* **The Analyst (Silent):** Runs asynchronously. meaningful updates `User_Tags` and `Resonance_Score`.
* **The Roleplayer (Active):** Generates responses based on `System_Prompt` + `Memory` + `User_Input`.
* **The Safety Guard:** Pre-flight check for sensitive keywords.

---

## 5. App/User Flow

1. **Onboarding:**
* User Authorizes (WeChat Login).
* Brief Intro: "Connect your mind to the void..."
* Land on **Chat Interface (Fog State)**.


2. **The Loop (Fog Phase):**
* User types text.
* Fog changes color.
* AI replies text-only.
* Resonance Bar increases (+1% per interaction).


3. **The Event (100% Resonance):**
* User sends message triggering 100%.
* **Animation:** Fog swirls, light flashes.
* **Reveal:** "I have taken form based on your heart." -> Avatar appears.
* **Unlock:** Voice Microphone icon becomes active.


4. **The Loop (Awakened Phase):**
* User uses Text or Voice.
* User visits **Store** to buy a new background.
* User runs out of Energy -> Prompt to watch Ad.



---

## 6. Tech Stack

| Layer | Technology | Rationale |
| --- | --- | --- |
| **Framework** | **Uni-app (Vue3 + TS)** | Cross-platform, efficient for WeChat Mini Programs. |
| **Backend** | **WeChat CloudBase** | Serverless (Cloud Functions), NoSQL DB, Native integration. |
| **Database** | **CloudBase JSON DB** | Flexible schema for user profiles and chat logs. |
| **AI Model** | **Moonshot AI (Kimi)** | High context window, good Chinese nuance, cost-effective. |
| **Voice (ASR/TTS)** | **WeChat Native / OpenAI / Azure** | *Start with WeChat native ASR for input, 3rd party TTS for output.* |
| **Styling** | **SCSS** | For complex animations (Fog) and theming. |

### 6.1 Database Schema (Simplified)

**`users` Collection:**

```json
{
  "_openid": "string",
  "energy": 100,
  "resonance": 45,
  "state": "foggy", // 'foggy' | 'awakened'
  "avatar_type": null, // 'healer', 'logic', 'companion'
  "is_vip": false,
  "memory_tags": ["anxious", "likes_cats"]
}

```

---

## 7. Implementation Plan

### Phase 1: Skeleton & The Fog (MVP Sprint 1)

* **Goal:** Functional chat with "Fog" UI.
* **Tasks:**
* Setup CloudBase environment.
* Implement `FogContainer` animation.
* Connect Moonshot API for text chat (Streaming).
* Implement Safety Logic (SOS Card).



### Phase 2: Resonance & Awakening (MVP Sprint 2)

* **Goal:** The evolution mechanic.
* **Tasks:**
* Implement "The Analyst" logic to update resonance and tags.
* Create 3 basic Avatars (static images or simple Live2D).
* Build the "Unlock Animation" sequence.
* Implement Avatar matching logic based on tags.



### Phase 3: Voice & Energy (MVP Sprint 3)

* **Goal:** High-value features and limits.
* **Tasks:**
* Integrate WeChat Recorder Manager (Push-to-Talk).
* Integrate TTS API.
* Implement Energy deduction logic and UI.



### Phase 4: Monetization & Polish (Launch Ready)

* **Goal:** Revenue ready.
* **Tasks:**
* Build "Skin Store" UI.
* Implement VIP logic.
* Final UI polish (Morandi colors, fonts).
* **Launch!**