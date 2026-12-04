import useReveal from '../hooks/useReveal.js'

// Enveloppe une section pour lui donner l'apparition au défilement.
export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useReveal()

  return (
    <Tag ref={ref} className={`reveal ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  )
}
