import { tsImport } from 'tsx/esm/api'

const VALID_DIFFICULTIES = new Set(['foundation', 'core', 'exam-challenge'])
const VALID_TYPES = new Set([
  'mcq',
  'multi-select',
  'fill-blanks',
  'matching',
  'categorise',
  'short-answer',
])
const VALID_COLORS = new Set([
  'indigo',
  'teal',
  'emerald',
  'blue',
  'violet',
  'amber',
  'rose',
  'cyan',
])

async function main() {
  const mod = await tsImport('../src/data/subjects/index.ts', import.meta.url)
  const SUBJECTS = mod.SUBJECTS

  const errors = []
  const seenSubjectIds = new Set()
  const seenUnitIds = new Set()
  const seenTopicIds = new Set()
  const seenQuestionIds = new Set()

  const typeCounts = {
    mcq: 0,
    'multi-select': 0,
    'fill-blanks': 0,
    matching: 0,
    categorise: 0,
    'short-answer': 0,
  }

  let totalUnits = 0
  let totalTopics = 0
  let totalQuestions = 0

  if (!Array.isArray(SUBJECTS) || SUBJECTS.length === 0) {
    errors.push('SUBJECTS must be a non-empty array.')
  } else {
    for (const subject of SUBJECTS) {
      if (!subject.id || typeof subject.id !== 'string') {
        errors.push('Found subject without a valid string id.')
        continue
      }
      if (seenSubjectIds.has(subject.id)) {
        errors.push(`Duplicate subject id: "${subject.id}"`)
      }
      seenSubjectIds.add(subject.id)

      if (!VALID_COLORS.has(subject.accentColor)) {
        errors.push(`Subject "${subject.id}" has invalid accentColor "${subject.accentColor}"`)
      }
      if (!Array.isArray(subject.units) || subject.units.length === 0) {
        errors.push(`Subject "${subject.id}" must contain at least one unit.`)
        continue
      }

      for (const unit of subject.units) {
        totalUnits++
        if (!unit.id || seenUnitIds.has(unit.id)) {
          errors.push(`Invalid or duplicate unit id: "${unit.id}" in subject "${subject.id}"`)
        }
        seenUnitIds.add(unit.id)

        if (!Array.isArray(unit.topics) || unit.topics.length === 0) {
          errors.push(`Unit "${unit.id}" must contain at least one topic.`)
          continue
        }

        for (const topic of unit.topics) {
          totalTopics++
          if (!topic.id || seenTopicIds.has(topic.id)) {
            errors.push(`Invalid or duplicate topic id: "${topic.id}" in unit "${unit.id}"`)
          }
          seenTopicIds.add(topic.id)

          const kc = topic.knowledgeCard
          if (!kc || typeof kc.summary !== 'string' || kc.summary.trim().length < 20) {
            errors.push(`Topic "${topic.code}" (${topic.id}) is missing a meaningful knowledgeCard.summary.`)
          }
          if (!kc || !Array.isArray(kc.keyTerms) || kc.keyTerms.length < 3) {
            errors.push(`Topic "${topic.code}" (${topic.id}) needs at least 3 knowledgeCard.keyTerms.`)
          } else {
            for (const kt of kc.keyTerms) {
              if (!kt.term?.trim() || !kt.definition?.trim()) {
                errors.push(`Topic "${topic.code}" has an empty keyTerm or definition.`)
              }
            }
          }
          if (!kc || !Array.isArray(kc.examTips) || kc.examTips.length < 2) {
            errors.push(`Topic "${topic.code}" (${topic.id}) needs at least 2 knowledgeCard.examTips.`)
          }

          if (!Array.isArray(topic.questions) || topic.questions.length < 8) {
            errors.push(
              `Topic "${topic.code}" (${topic.id}) has ${topic.questions?.length ?? 0} questions (minimum required: 8).`,
            )
            continue
          }

          for (const q of topic.questions) {
            totalQuestions++
            if (!q.id || typeof q.id !== 'string') {
              errors.push(`Topic "${topic.code}" contains a question without a string id.`)
              continue
            }
            if (seenQuestionIds.has(q.id)) {
              errors.push(`Duplicate question id: "${q.id}"`)
            }
            seenQuestionIds.add(q.id)

            if (!VALID_TYPES.has(q.type)) {
              errors.push(`Question "${q.id}" has invalid type "${q.type}".`)
              continue
            }
            typeCounts[q.type]++

            if (!VALID_DIFFICULTIES.has(q.difficulty)) {
              errors.push(`Question "${q.id}" has invalid difficulty "${q.difficulty}".`)
            }
            if (!q.prompt?.trim()) {
              errors.push(`Question "${q.id}" has empty prompt.`)
            }
            if (!q.hint?.trim()) {
              errors.push(`Question "${q.id}" has empty hint.`)
            }
            if (!q.explanation?.trim()) {
              errors.push(`Question "${q.id}" has empty explanation.`)
            }
            if (typeof q.marks !== 'number' || !Number.isInteger(q.marks) || q.marks < 1) {
              errors.push(`Question "${q.id}" has invalid marks "${q.marks}".`)
            }

            switch (q.type) {
              case 'mcq': {
                if (!Array.isArray(q.options) || q.options.length < 3) {
                  errors.push(`MCQ "${q.id}" must have at least 3 options.`)
                } else if (
                  !Number.isInteger(q.correctIndex) ||
                  q.correctIndex < 0 ||
                  q.correctIndex >= q.options.length
                ) {
                  errors.push(`MCQ "${q.id}" has out-of-range correctIndex ${q.correctIndex}.`)
                }
                break
              }

              case 'multi-select': {
                if (!Array.isArray(q.options) || q.options.length < 3) {
                  errors.push(`Multi-select "${q.id}" must have at least 3 options.`)
                }
                if (!Array.isArray(q.correctIndices) || q.correctIndices.length < 2) {
                  errors.push(`Multi-select "${q.id}" must have at least 2 correctIndices.`)
                } else {
                  const uniqueIdx = new Set(q.correctIndices)
                  if (uniqueIdx.size !== q.correctIndices.length) {
                    errors.push(`Multi-select "${q.id}" has duplicate correctIndices.`)
                  }
                  for (const idx of q.correctIndices) {
                    if (!Number.isInteger(idx) || idx < 0 || idx >= q.options.length) {
                      errors.push(`Multi-select "${q.id}" has invalid correctIndex ${idx}.`)
                    }
                  }
                }
                break
              }

              case 'fill-blanks': {
                if (!Array.isArray(q.segments) || q.segments.length < 2) {
                  errors.push(`Fill-blanks "${q.id}" must have at least 2 segments.`)
                }
                if (!Array.isArray(q.answers) || q.answers.length !== q.segments.length - 1) {
                  errors.push(
                    `Fill-blanks "${q.id}" answers length (${q.answers?.length}) must equal segments.length - 1 (${q.segments?.length - 1}).`,
                  )
                }
                if (!Array.isArray(q.wordBank) || q.wordBank.length <= q.answers.length) {
                  errors.push(
                    `Fill-blanks "${q.id}" wordBank must include distractors (more chips than blanks).`,
                  )
                } else {
                  const bankPool = [...q.wordBank]
                  for (const ans of q.answers) {
                    const idx = bankPool.indexOf(ans)
                    if (idx === -1) {
                      errors.push(
                        `Fill-blanks "${q.id}" answer "${ans}" is missing from wordBank.`,
                      )
                    } else {
                      bankPool.splice(idx, 1)
                    }
                  }
                }
                break
              }

              case 'matching': {
                if (!Array.isArray(q.pairs) || q.pairs.length < 3) {
                  errors.push(`Matching "${q.id}" must have at least 3 pairs.`)
                } else {
                  const ids = new Set()
                  const lefts = new Set()
                  const rights = new Set()
                  for (const p of q.pairs) {
                    if (!p.id || ids.has(p.id)) {
                      errors.push(`Matching "${q.id}" has duplicate/missing pair id "${p.id}".`)
                    }
                    if (!p.left?.trim() || lefts.has(p.left.trim())) {
                      errors.push(`Matching "${q.id}" has duplicate/empty left term "${p.left}".`)
                    }
                    if (!p.right?.trim() || rights.has(p.right.trim())) {
                      errors.push(`Matching "${q.id}" has duplicate/empty right description "${p.right}".`)
                    }
                    ids.add(p.id)
                    lefts.add(p.left?.trim())
                    rights.add(p.right?.trim())
                  }
                }
                break
              }

              case 'categorise': {
                if (!Array.isArray(q.categories) || q.categories.length < 2 || q.categories.length > 3) {
                  errors.push(`Categorise "${q.id}" must have 2 or 3 categories.`)
                }
                if (!Array.isArray(q.items) || q.items.length < 4) {
                  errors.push(`Categorise "${q.id}" must have at least 4 items.`)
                }
                if (Array.isArray(q.categories) && Array.isArray(q.items)) {
                  const catIds = new Set(q.categories.map((c) => c.id))
                  if (catIds.size !== q.categories.length) {
                    errors.push(`Categorise "${q.id}" has duplicate category ids.`)
                  }
                  const usedCats = new Set()
                  const itemIds = new Set()
                  for (const item of q.items) {
                    if (!item.id || itemIds.has(item.id)) {
                      errors.push(`Categorise "${q.id}" has duplicate/missing item id "${item.id}".`)
                    }
                    itemIds.add(item.id)
                    if (!catIds.has(item.categoryId)) {
                      errors.push(
                        `Categorise "${q.id}" item "${item.id}" references unknown categoryId "${item.categoryId}".`,
                      )
                    } else {
                      usedCats.add(item.categoryId)
                    }
                  }
                  for (const cid of catIds) {
                    if (!usedCats.has(cid)) {
                      errors.push(`Categorise "${q.id}" category "${cid}" has 0 items assigned.`)
                    }
                  }
                }
                break
              }

              case 'short-answer': {
                if (!q.modelAnswer?.trim()) {
                  errors.push(`Short-answer "${q.id}" is missing modelAnswer.`)
                }
                if (!Array.isArray(q.markScheme) || q.markScheme.length < 2) {
                  errors.push(`Short-answer "${q.id}" must have at least 2 markScheme points.`)
                } else {
                  let markSum = 0
                  for (const ms of q.markScheme) {
                    if (!ms.id || !ms.point?.trim()) {
                      errors.push(`Short-answer "${q.id}" has incomplete markScheme point.`)
                    }
                    if (!Array.isArray(ms.keywords) || ms.keywords.length === 0) {
                      errors.push(`Short-answer "${q.id}" markScheme point "${ms.id}" needs keywords.`)
                    }
                    if (typeof ms.marks !== 'number' || ms.marks < 1) {
                      errors.push(`Short-answer "${q.id}" markScheme point "${ms.id}" needs positive marks.`)
                    }
                    markSum += ms.marks
                  }
                  if (markSum !== q.marks) {
                    errors.push(
                      `Short-answer "${q.id}" markScheme sum (${markSum}) does not equal question.marks (${q.marks}).`,
                    )
                  }
                }
                break
              }
            }
          }
        }
      }
    }
  }

  console.log('\n=== GCSE Subject Dataset Validation ===')
  console.log(`Subjects : ${SUBJECTS?.length ?? 0}`)
  console.log(`Units    : ${totalUnits}`)
  console.log(`Topics   : ${totalTopics}`)
  console.log(`Questions: ${totalQuestions}`)
  console.log('By type  :', JSON.stringify(typeCounts))

  if (errors.length > 0) {
    console.error(`\n❌ Validation FAILED with ${errors.length} error(s):\n`)
    for (const err of errors) {
      console.error(`  - ${err}`)
    }
    process.exit(1)
  }

  console.log('\n✅ All subject datasets passed integrity validation!\n')
}

main().catch((err) => {
  console.error('❌ Validation crashed:', err)
  process.exit(1)
})
