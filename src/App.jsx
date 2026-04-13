import { useState } from 'react'
import teamMembers from './data/teamMembers'
import PageHeader from './components/PageHeader'
import TeamGrid from './components/TeamGrid'
import PageFooter from './components/PageFooter'

const App = () => {
  const [darkMode, setDarkMode] = useState(true)

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-white dark:bg-navy-900 text-gray-900 dark:text-white transition-colors duration-300 px-6 py-12 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-3xl">

          <PageHeader
            title="The creative crew"
            subtitle="Who we are"
            description="We are a team of creatively diverse, driven, innovative individuals working in various locations from the world."
            darkMode={darkMode}
            onToggle={() => setDarkMode(!darkMode)}
          />

          <TeamGrid members={teamMembers} />

          <PageFooter author="tu nombre" source="devChallenges.io" />

        </div>
      </div>
    </div>
  )
}

export default App