import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export default function Accordion({ items }) {
  const [open, setOpen] = useState(0)

  return (
    <div className="accordion">
      {items.map((item, index) => {
        const isOpen = open === index
        const panelId = `accordion-panel-${index}`

        return (
          <div className={`accordion__item${isOpen ? ' is-open' : ''}`} key={item.title}>
            <h2 className="accordion__heading">
              <button
                type="button"
                className="accordion__button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : index)}
              >
                <span>{item.title}</span>
                <ChevronDown size={18} aria-hidden="true" />
              </button>
            </h2>
            <div id={panelId} className="accordion__panel" hidden={!isOpen}>
              {item.content}
            </div>
          </div>
        )
      })}
    </div>
  )
}
