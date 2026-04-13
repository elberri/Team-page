import TeamCard from './TeamCard'

const TeamGrid = ({ members }) => {
  const row1 = members.slice(0, 3)
  const row2 = members.slice(3, 6)

  return (
    <section aria-label="Equipo">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {row1.map((member, i) => (
          <div key={member.id} className={i === 1 ? 'sm:-mt-8' : ''}>
            <TeamCard member={member} index={i} />
          </div>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {row2.map((member, i) => (
          <div key={member.id} className={i === 1 ? 'sm:mt-8' : ''}>
            <TeamCard member={member} index={i + 3} />
          </div>
        ))}
      </div>
    </section>
  )
}

export default TeamGrid