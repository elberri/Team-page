const TeamCard = ({ member, index }) => {
  const animationDelay = `${index * 100}ms`

  return (
    <div
      className="animate-fadeUp group relative overflow-hidden rounded-sm bg-gray-100 dark:bg-card transition-colors duration-300"
      style={{ animationDelay, opacity: 0 }}
    >
      {/* Foto */}
      <div className="relative h-64 w-full overflow-hidden sm:h-72">
        <img
          src={member.image}
          alt={`Foto de ${member.name}`}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            e.target.style.display = 'none'
            e.target.nextSibling.style.display = 'flex'
          }}
        />

        {/* Placeholder con iniciales */}
        <div
          className="absolute inset-0 hidden items-center justify-center bg-navy-700 text-3xl font-display font-bold text-white/40"
          aria-hidden="true"
        >
          {member.name.split(' ').map((n) => n[0]).join('')}
        </div>

        {/* Etiqueta de rol rotada */}
        <div className="absolute right-0 top-0 flex h-full items-center justify-center bg-gray-200/80 dark:bg-navy-800/70 px-1.5 transition-colors duration-300">
          <span className="rotate-label text-[10px] font-body font-medium uppercase tracking-widest text-gray-500 dark:text-white/60">
            {member.role}
          </span>
        </div>
      </div>

      {/* Nombre */}
      <div className="px-3 py-2.5">
        <p className="font-body text-sm font-medium text-gray-800 dark:text-white/90">
          {member.name}
        </p>
      </div>
    </div>
  )
}

export default TeamCard