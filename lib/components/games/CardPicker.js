import { html } from '../../deps/html.js'
import { Card } from './Card.js'
import { TOKENS } from './PlayerTokens.js'

export function CardPicker(props) {
  const wrapperStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    gridGap: '8px',
    justifyContent: 'center',
    padding: '32px 8px',
  }

  const cards = props.deck.map((c, i) => {
    const tokenIndex = props.drawnCards[i]
    const lastSeen = props.lastDrawnCardIdx === i
    const onSelect = () => props.onSelect(i)
    return html`<${Card}
      content=${tokenIndex ? (lastSeen ? null : c) : i + 1}
      playerToken=${tokenIndex ? TOKENS[tokenIndex] : null}
      key=${i}
      onClick=${onSelect}
      width=${52}
    />`
  })
  return html`<div style=${wrapperStyle}>${cards}</div>`
}
