# Adding a New GCSE Subject Guide

This repository uses a **modular, data-driven multi-subject architecture**. Adding any new GCSE subject (e.g., AQA Biology, Edexcel Maths, OCR Computer Science, WJEC Chemistry) requires **zero changes to the core UI, routing, mastery engine, or persistence layer**.

This guide is designed for both human contributors and future AI coding sessions.

---

## 1. Folder & File Conventions

Create a self-contained folder for the new subject under `src/data/subjects/<subject-id>/`:

```text
src/data/subjects/
├── index.ts                      # Central subject registry (register your subject here)
├── wjec-ict-unit1/               # Existing subject
│   ├── index.ts                  # Exports the Subject object
│   ├── unit1-1.ts                # Unit 1.1 topics & questions
│   ├── unit1-2.ts                # Unit 1.2 topics & questions
│   └── unit1-3.ts                # Unit 1.3 topics & questions
└── <new-subject-id>/             # e.g. aqa-biology-paper1
    ├── index.ts                  # Exports the Subject object
    ├── unit1.ts                  # Split cleanly by unit/section
    └── unit2.ts
```

### Naming Conventions
- **`subject.id`**: Kebab-case slug, unique across all subjects (e.g. `aqa-biology-paper1`, `ocr-cs-j277-p1`).
- **`unit.id`**: Prefixed or scoped cleanly (e.g. `bio-unit-1`, `cs-1.1`).
- **`topic.id`**: Unique within the subject (e.g. `bio-1.1`, `ict-1.2.3`).
- **`question.id`**: **Globally unique** Sparx-style code following `<PREFIX>-<TOPIC_CODE>-Q<NN>`, e.g.:
  - `BIO-4.1.1-Q01`
  - `CS-1.2.1-Q04`
  - `MATH-N1-Q12`

> **Important:** TypeScript uses `verbatimModuleSyntax: true`. Always import types with `import type { Subject, Unit } from '../../../types/quiz'`.

---

## 2. Full TypeScript Schema (`src/types/quiz.ts`)

### Subject, Unit, Topic & KnowledgeCard

```ts
import type { Subject } from '../../../types/quiz'

export const myNewSubject: Subject = {
  id: 'aqa-biology-paper1',
  name: 'GCSE Biology (Paper 1)',
  examBoard: 'AQA',
  code: '8461/1',
  description: 'Cell biology, organisation, infection & response, and bioenergetics.',
  accentColor: 'emerald', // 'indigo' | 'teal' | 'emerald' | 'blue' | 'violet' | 'amber' | 'rose' | 'cyan'
  icon: 'microscope',     // 'monitor' | 'flask-conical' | 'calculator' | 'book-open' | 'globe' | 'cpu' | 'atom' | 'microscope' | 'landmark' | 'code-2' | 'briefcase' | 'heart-pulse' | 'music' | 'palette' | 'scale'
  units: [
    {
      id: 'bio-u1',
      code: '4.1',
      title: 'Cell Biology',
      description: 'Cell structure, cell division, and transport in cells.',
      topics: [
        {
          id: 'bio-4.1.1',
          code: '4.1.1',
          title: 'Cell structure',
          knowledgeCard: {
            summary:
              'Eukaryotic cells (animal and plant) contain a nucleus, whereas prokaryotic cells (bacteria) store genetic material as a single DNA loop in the cytoplasm.',
            keyTerms: [
              { term: 'Mitochondria', definition: 'Sub-cellular structure where aerobic respiration releases energy.' },
              { term: 'Ribosome', definition: 'Site of protein synthesis in both eukaryotic and prokaryotic cells.' },
            ],
            examTips: [
              'Never write that mitochondria "produce" or "make" energy — always say they "release energy during aerobic respiration".',
              'Remember plant cells have chloroplasts, a cellulose cell wall, and a permanent vacuole in addition to animal cell organelles.',
            ],
          },
          questions: [/* see all 6 types below */],
        },
      ],
    },
  ],
}
```

---

## 3. Copy-Paste Examples for All 6 Question Types

Every question shares these required base fields:
- `id`: globally unique Sparx code (e.g. `'BIO-4.1.1-Q01'`)
- `type`: one of the 6 literal types below
- `difficulty`: `'foundation' | 'core' | 'exam-challenge'`
- `prompt`: clear exam-style question stem
- `scenario` *(optional)*: realistic applied context box shown above the prompt
- `hint`: supportive nudge shown on retry without giving away the answer
- `explanation`: crisp post-answer explanation reinforcing the mark-scheme reasoning
- `marks`: positive integer (`1`–`6`)

### 3.1 `mcq` — Single-Choice Multiple Choice

```ts
{
  id: 'BIO-4.1.1-Q01',
  type: 'mcq',
  difficulty: 'foundation',
  prompt: 'Which sub-cellular structure is the site of protein synthesis?',
  options: ['Nucleus', 'Ribosome', 'Cell membrane', 'Vacuole'],
  correctIndex: 1,
  hint: 'Think of the tiny structures found in both bacterial and eukaryotic cells.',
  explanation: 'Ribosomes synthesise proteins by linking amino acids together.',
  marks: 1,
}
```

### 3.2 `multi-select` — Tick All That Apply (Exact Match)

```ts
{
  id: 'BIO-4.1.1-Q02',
  type: 'multi-select',
  difficulty: 'core',
  prompt: 'Select ALL three structures found in a typical plant cell that are absent from an animal cell.',
  options: [
    'Cellulose cell wall',
    'Mitochondria',
    'Permanent vacuole',
    'Chloroplasts',
    'Cytoplasm',
  ],
  correctIndices: [0, 2, 3],
  hint: 'Animal cells still respire and have jelly-like cytoplasm.',
  explanation: 'Plant cells additionally contain a cellulose cell wall, a permanent vacuole filled with cell sap, and chloroplasts for photosynthesis.',
  marks: 2,
}
```

### 3.3 `fill-blanks` — Word-Bank Sentence Completion (with Distractors)

> **Rule:** `segments.length` MUST equal `answers.length + 1`, every string in `answers` MUST appear in `wordBank`, and `wordBank` should include at least 2 realistic distractors.

```ts
{
  id: 'BIO-4.1.1-Q03',
  type: 'fill-blanks',
  difficulty: 'core',
  prompt: 'Complete the explanation of magnification using the word bank.',
  segments: [
    'An electron microscope has a much higher ',
    ' and magnification than a light microscope, allowing scientists to see internal structures of ',
    ' such as mitochondria.',
  ],
  answers: ['resolution', 'organelles'],
  wordBank: ['resolution', 'organelles', 'osmosis', 'plasmids', 'diffusion'],
  hint: 'The first blank means the ability to distinguish two closely spaced points as separate.',
  explanation: 'Electron microscopes offer greater magnification and higher resolution, revealing fine detail inside sub-cellular organelles.',
  marks: 2,
}
```

### 3.4 `matching` — Click-to-Pair Terms & Descriptions

> **Rule:** Include 3 to 5 pairs with unique `id`, `left`, and `right` values. The UI automatically shuffles the right-hand column.

```ts
{
  id: 'BIO-4.1.1-Q04',
  type: 'matching',
  difficulty: 'core',
  prompt: 'Match each cell organelle to its primary function.',
  pairs: [
    { id: 'p1', left: 'Nucleus', right: 'Contains genetic material that controls cell activities' },
    { id: 'p2', left: 'Cell membrane', right: 'Controls the movement of substances in and out of the cell' },
    { id: 'p3', left: 'Chloroplast', right: 'Absorbs light energy for photosynthesis' },
    { id: 'p4', left: 'Mitochondria', right: 'Site of aerobic respiration to release energy' },
  ],
  hint: 'Start with the chloroplast (photosynthesis) and nucleus (DNA).',
  explanation: 'Each organelle has a specialised role essential to cell survival.',
  marks: 4,
}
```

### 3.5 `categorise` — Sort Items into 2–3 Buckets

> **Rule:** Provide 2 or 3 `categories` and at least 4 `items`. Every `item.categoryId` MUST match an existing category `id`.

```ts
{
  id: 'BIO-4.1.1-Q05',
  type: 'categorise',
  difficulty: 'core',
  prompt: 'Sort each feature into Eukaryotic Cells or Prokaryotic Cells.',
  categories: [
    { id: 'euk', label: 'Eukaryotic Cells', description: 'Animal and plant cells' },
    { id: 'prok', label: 'Prokaryotic Cells', description: 'Bacterial cells' },
  ],
  items: [
    { id: 'i1', text: 'DNA enclosed in a nucleus', categoryId: 'euk' },
    { id: 'i2', text: 'Small rings of DNA called plasmids', categoryId: 'prok' },
    { id: 'i3', text: 'Contains mitochondria', categoryId: 'euk' },
    { id: 'i4', text: 'Single loop of chromosomal DNA free in cytoplasm', categoryId: 'prok' },
  ],
  hint: 'Prokaryotes are simpler bacterial cells with no membrane-bound nucleus.',
  explanation: 'Eukaryotes have a nucleus and membrane-bound organelles like mitochondria; prokaryotes have a free DNA loop and often plasmids.',
  marks: 2,
}
```

### 3.6 `short-answer` — Applied Scenario with Keyword Hints & Self-Marked Scheme

> **Rule:** Sum of `markScheme[i].marks` MUST equal `question.marks`. Each point must include lowercase `keywords` for live hint detection.

```ts
{
  id: 'BIO-4.1.1-Q06',
  type: 'short-answer',
  difficulty: 'exam-challenge',
  scenario: 'A student prepares a slide of onion epidermal cells and views them under a light microscope using a ×10 eyepiece and ×40 objective lens.',
  prompt: 'Calculate the total magnification and explain why iodine solution is added to the onion cells before viewing. (3 marks)',
  placeholder: 'Show your magnification calculation and explain the role of iodine stain...',
  modelAnswer:
    'Total magnification = 10 × 40 = ×400. Iodine solution is a stain that binds to starch and darkens transparent cell structures (such as the nucleus and cell wall), increasing contrast so they are visible under the light microscope.',
  markScheme: [
    {
      id: 'ms1',
      point: 'Correct total magnification calculated: 10 × 40 = ×400',
      keywords: ['400', '10 x 40', '10 × 40'],
      marks: 1,
    },
    {
      id: 'ms2',
      point: 'Identifies iodine as a stain / dye applied to colourless/transparent cells',
      keywords: ['stain', 'dye', 'transparent', 'colourless', 'colorless'],
      marks: 1,
    },
    {
      id: 'ms3',
      point: 'Explains that it increases contrast / makes structures such as the nucleus or cell wall visible',
      keywords: ['contrast', 'visible', 'nucleus', 'see', 'highlight'],
      marks: 1,
    },
  ],
  hint: 'Multiply eyepiece × objective for total magnification, then explain why clear onion skin needs a stain.',
  explanation: 'Total magnification is eyepiece × objective (×400). Stains like iodine add contrast to transparent sub-cellular structures.',
  marks: 3,
}
```

---

## 4. Registering the Subject

Open `src/data/subjects/index.ts`, import your new subject, and append it to the `SUBJECTS` array:

```ts
import type { Subject } from '../../types/quiz'
import { wjecIctUnit1 } from './wjec-ict-unit1'
import { myNewSubject } from './aqa-biology-paper1'

export const SUBJECTS: Subject[] = [
  wjecIctUnit1,
  myNewSubject,
]
```

That's it! The Subject Hub, Topic & Skill Map, unified Practice (including exam questions), Quick Recall Mix, Knowledge Cards, and Automatic Per-Username Progress Tracking will automatically discover and render the new subject.

---

## 5. Pre-Commit Validation Checklist

Before committing a new subject, run both checks:

```bash
npm run validate
npm run build
```

`npm run validate` verifies:
- [ ] Every subject, unit, and topic has a unique `id` and non-empty metadata.
- [ ] **Zero duplicate question IDs** across all subjects.
- [ ] Every topic has a populated `knowledgeCard` (`summary`, >= 3 `keyTerms`, >= 2 `examTips`).
- [ ] Every topic has **at least 8 questions** (recommended: 10–12 covering all 6 interactive types).
- [ ] Every question has valid answers, non-empty `hint` and `explanation`, positive `marks`, and passes strict schema rules for its `type`.
- [ ] `npm run build` passes strict TypeScript compilation (`tsc -b`) and Vite production bundling without errors.
