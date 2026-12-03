import { countEvent } from '../analytics'
import type { OpenQuestion } from '../data/openQuestions'
import { OpenQuestionNote } from '../panel/OpenQuestions'
import { feedbackUrl } from './format'

// Every judgement call about where something is, as far as the reader has read.
export function OpenQuestions({ questions }: { questions: OpenQuestion[] }) {
  const general = feedbackUrl({ kind: 'general' })
  return (
    <>
      <p className="lede">
        Where the book, the gazetteers and other readers disagree, the map shows one reading and says so. These are the
        places still in question, as far as you’ve read. Other readings come from James Luther Bell’s{' '}
        <a href="https://ttu-ir.tdl.org/bitstreams/ec52ab01-a89b-423d-aee5-92df180a15c4/download">
          annotated dissertation
        </a>{' '}
        (2000) and Joe Hazelton’s reader’s map on Gaia GPS. <a href="#/about/how-its-built">How it’s built</a> says how
        places are worked out.
      </p>
      {questions.length === 0 ? (
        <p className="meta">No open questions up to this point in the book.</p>
      ) : (
        questions.map((q) => <OpenQuestionNote key={q.id} q={q} />)
      )}
      {general && (
        <p>
          <a href={general} target="_blank" rel="noreferrer" onClick={() => countEvent('feedback-general')}>
            Suggest a correction or a new reading
          </a>
        </p>
      )}
    </>
  )
}
