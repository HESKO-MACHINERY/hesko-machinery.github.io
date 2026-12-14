import DotPicture from './DotPicture.jsx'

/* A titled row of picture cards. cards: [{ shape, kicker?, title, text?, list?, result? }].
   A list item is a string, or { n, text } for a numbered row. "result" closes the card with a check line.
   "compact" makes small tiles with just a picture and a label. */
export default function Showcase({ id, title, cards, columns = 3, compact = false }) {
  return (
    <div className={`showcase cols-${columns}${compact ? ' compact' : ''}`}>
      <h2 className="showcase-title" id={id}>{title}</h2>
      <ul className="cards" aria-labelledby={id}>
        {cards.map((card) => (
          <li className="card" key={card.title}>
            <DotPicture shape={card.shape} count={compact ? 620 : 760} />
            <div className="card-body">
              {card.kicker && <p className="card-kicker">{card.kicker}</p>}
              <h3>{card.title}</h3>
              {card.text && <p className="card-text">{card.text}</p>}
              {card.list && (
                <ul className={'card-list' + (typeof card.list[0] === 'object' ? ' numbered' : '')}>
                  {card.list.map((item) => typeof item === 'object'
                    ? <li key={item.text}><span className="card-num">{item.n}</span>{item.text}</li>
                    : <li key={item}>{item}</li>)}
                </ul>
              )}
              {card.result && (
                <p className="card-result">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="7.25" stroke="currentColor" strokeWidth="1.2" /><path d="m5 8.2 2 2 4-4.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  {card.result}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
