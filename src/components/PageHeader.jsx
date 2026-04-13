const PageHeader = ({ title, subtitle, description, darkMode, onToggle }) => {
  return (
    <header className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">

      <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl max-w-xs">
        {title}
      </h1>

      <div className="flex max-w-sm flex-col gap-2 sm:pt-2">
        <div className="flex items-center gap-2">

          <button
            onClick={onToggle}
            aria-label={darkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            className="text-xl transition-transform duration-300 hover:scale-125 focus:outline-none"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>

          <span className="font-body text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-white/50">
            {subtitle}
          </span>
        </div>

        <p className="font-body text-sm leading-relaxed text-gray-500 dark:text-white/70">
          {description}
        </p>
      </div>
    </header>
  )
}

export default PageHeader