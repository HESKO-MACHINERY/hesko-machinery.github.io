import DotPicture from './DotPicture.jsx'

/* A titled row of picture cards. cards: [{ shape, kicker?, title, text?, list? }].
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
              {card.list && <ul className="card-list">{card.list.map((item) => <li key={item}>{item}</li>)}</ul>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
