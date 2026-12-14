import { HREF } from '../../routes.js'
import { useLang } from '../../i18n.jsx'
import Tree from '../tree/Tree.jsx'
import Showcase from '../tree/Showcase.jsx'
import { PHASES } from '../deal-lifecycle/phases.js'

/* The Process page below the wheel: the whole deal in one block (phases and their stages), then one
   picture card per phase with its first steps and the result it ends with. All text comes from the
   deal stages in i18n; only the phase names are their own. */

const PHASE_ICONS = ['sourcing', 'docs', 'machinery', 'logistics']
const STAGE_ICONS = ['inquiry', 'sourcing', 'goods', 'docs', 'payment', 'machinery', 'quality', 'sea', 'customs', 'pin']
const PHASE_SHAPES = ['goods', 'customs', 'quality', 'sea']
// What a phase ends with: the closing label of its last stage's diagram (life.visual.<stage>[index]).
const RESULTS = [['samples', 4], ['payment', 5], ['quality', 5], ['delivery', 4]]

const num = (i) => String(i + 1).padStart(2, '0')

function Arrow() {
  return <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M11.9852 4L12 10.7704H10.9314V6.60741L10.9462 5.80741L4.74211 12L4 11.2444L10.2041 5.03704L9.47681 5.05185L5.21707 5.05185V4L11.9852 4Z" fill="currentColor" /></svg>
}

export default function App() {
  const { t, lang } = useLang()
  const stages = t('life.stages')
  const phases = t('life.phases')

  const groups = PHASES.map((ids, k) => ({
    name: phases[k], icon: PHASE_ICONS[k],
    items: ids.map((i) => ({ label: stages[i].name, desc: stages[i].lead, icon: STAGE_ICONS[i] })),
  }))
  const cards = PHASES.map((ids, k) => ({
    shape: PHASE_SHAPES[k],
    kicker: ids.length > 1 ? `${num(ids[0])} — ${num(ids[ids.length - 1])}` : num(ids[0]),
    title: phases[k],
    list: ids.map((i) => ({ n: num(i), text: stages[i].features[0] })),
    result: t('life.visual.' + RESULTS[k][0])[RESULTS[k][1]],
  }))

  return (
    <section className="overview" aria-labelledby="overview-title">
      <div className="container">
        <header className="heading-row">
          <h2 id="overview-title">{t('life.mapTitle')}</h2>
          <a className="quote" href={HREF.quote}><span>{t('nav.quote')}</span><Arrow /></a>
        </header>
        <div className="tree-wrap"><Tree groups={groups} label={t('life.mapTitle')} lang={lang} /></div>
        <Showcase id="phase-results" title={t('life.resultsTitle')} cards={cards} columns={4} />
      </div>
    </section>
  )
}
