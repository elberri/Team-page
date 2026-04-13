const PageFooter = ({ author, source }) => {
  return (
    <footer className="mt-12 text-center">
      <p className="font-body text-xs text-white/30">
        created by{' '}
        <span className="font-medium text-white/50">{author}</span>
        {' · '}
        <span className="text-white/30">{source}</span>
      </p>
    </footer>
  )
}

export default PageFooter