# rules.md

## Project Mission

Build a **documentation-style educational website** for complete beginners to understand **the full lifecycle of AI training and usage**.

This is not a blog, not a landing page, and not a toy demo.

The site should feel like a **serious, long-term maintainable docs product**, similar in spirit to the React documentation experience:
- clear information architecture
- excellent reading flow
- beginner-friendly explanations
- professional UI
- scalable project structure

The core topic is:

> From 0 to understanding how AI is trained, aligned, retrieved, and used in real products.

---

## Core Product Goal

The website must help a user with **almost no AI background** gradually understand:

- what AI / ML / DL / LLM are
- why modern AI systems exist
- how models are trained
- what pretraining and post-training are
- how inference works
- what RAG is
- why vectorization / embeddings matter
- how AI concepts connect together instead of existing as isolated terms

Every concept introduced must be explained in a way that is:
- intuitive first
- technically correct
- connected to surrounding concepts
- useful for real understanding, not just memorization

---

## Target Audience

Assume the user:
- is curious about AI
- has heard terms like Transformer, RAG, embedding, fine-tuning, RLHF
- does **not** deeply understand them
- may have weak math background
- needs step-by-step explanation
- benefits from analogies, structure, and progressive disclosure

Default assumption:

> The reader is smart, but new to the field.

Do not skip steps.

---

## Required Explanation Style

Whenever a new concept is introduced, explain it using this structure whenever possible:

1. **What it is**
2. **Why it exists / what problem it solves**
3. **How it works**
4. **How it is used in practice**
5. **How it differs from nearby concepts**
6. **A minimal example**
7. **Common beginner misunderstandings**
8. **One-sentence takeaway**

Important rules:
- Start with intuition before formal definition
- Start with the problem before the solution
- Prefer concrete examples over abstract wording
- Avoid jargon unless immediately explained
- Do not assume prior knowledge unless already taught earlier in the learning path

---

## Content Scope

The site should cover at least the following areas.

### 1. Foundations
- What is AI
- What is Machine Learning
- What is Deep Learning
- What is a Large Language Model
- Relationship among them

### 2. Math for AI (only what is useful)
- vectors
- matrices
- linear algebra intuition
- probability and statistics intuition
- loss functions
- gradients
- optimization
- why math matters in AI

### 3. Data and Representation
- datasets
- labeling
- data cleaning
- tokens
- tokenization
- embeddings
- vectorization
- semantic representation

### 4. Model Structure
- neural networks
- layers
- parameters
- Transformer
- Attention
- why Transformers work well for language

### 5. Training Process
- forward pass
- loss
- backpropagation
- gradient descent
- parameter updates
- how models gradually improve

### 6. Pretraining and Post-Training
- pretraining
- supervised fine-tuning (SFT)
- alignment
- RLHF
- DPO
- why pretraining alone is not enough

### 7. Inference
- what inference means
- decoding
- temperature
- top-k
- top-p
- context window
- token limits

### 8. RAG and Knowledge Systems
- what RAG is
- why RAG exists
- embeddings
- vector databases
- retrieval
- reranking
- full RAG flow
- strengths and limitations of RAG

### 9. Evaluation and Real-World Problems
- hallucination
- bias
- reliability
- evaluation
- compute cost
- why large models are expensive

### 10. Product and Engineering View
- chatbot vs copilot vs agent
- where RAG fits
- how AI products are assembled from multiple layers
- model layer, retrieval layer, application layer, frontend layer

---

## Information Architecture Rules

The product must be structured like a real documentation site.

### Required Layout
Use a docs-style layout with:
- **top navigation**
- **left sidebar navigation**
- **main content area**
- **right table of contents**

### Sidebar Rules
The left sidebar should:
- reflect a full learning path
- support grouped sections
- show current page state
- support expandable/collapsible groups if useful

### Main Content Rules
The center content area should:
- prioritize readability
- support headings, callouts, code examples, concept cards, diagrams, summaries
- include previous / next navigation
- support internal cross-links between related concepts

### Right TOC Rules
The right sidebar should:
- show headings for current page
- highlight current reading section on scroll
- help long-form reading, not distract from it

---

## UX Principles

The site should feel:
- minimal
- modern
- clean
- technical but approachable
- documentation-first
- content-first

Do:
- make reading easy
- make hierarchy obvious
- use whitespace intentionally
- use callouts for important ideas
- use visual consistency
- show learning progression

Do not:
- build a flashy marketing site
- overload the page with animations
- use random gradients everywhere
- bury the content beneath decoration
- optimize for “wow” over clarity

---

## Technology Rules

### Package Manager
- Use **pnpm** only

### Preferred Stack
Default stack:
- **Next.js**
- **React**
- **TypeScript**
- **Tailwind CSS**

Preferred architecture:
- Next.js App Router
- content-driven docs structure
- reusable layout and content components

If another stack is chosen, there must be a strong justification.
Default assumption remains: **use Next.js**.

### Why Next.js is Preferred
Because this project is a docs-style site and benefits from:
- route-based content organization
- good SEO foundations
- scalable content architecture
- support for static pages / MDX later
- better long-term docs ergonomics

---

## Codebase Rules

### General
- Use TypeScript everywhere
- Prefer server-friendly, maintainable architecture
- Use clear naming
- Keep components small and composable
- Separate layout, navigation, and content concerns
- Avoid monolithic page files

### File Organization
Prefer a structure like:

```txt
app/
  layout.tsx
  page.tsx
  docs/
    [slug]/
      page.tsx

components/
  layout/
  navigation/
  docs/
  ui/

content/
  docs/

lib/
  navigation.ts
  utils.ts

types/