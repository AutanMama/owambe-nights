import Photo from '../ui/Photo'
import Reveal from '../ui/Reveal'

export default function Lineup({ people }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
      {people.map((person, i) => (
        <Reveal as="li" key={person.name} delay={i * 0.08} className="group flex items-center gap-4">
          <Photo src={person.image} alt="" className="size-20 shrink-0 rounded-full" imgClassName="transition-transform duration-500 group-hover:scale-110" />
          <div>
            <p className="display text-3xl">{person.name}</p>
            <p className="text-sm text-muted">{person.role}</p>
          </div>
        </Reveal>
      ))}
    </ul>
  )
}
