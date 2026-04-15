export default function RepoList({ repos }) {
  if (repos.length === 0) {
    return <p className="no-repos">No public repositories yet.</p>
  }

  return (
    <div className="repo-section">
      <h3 className="repo-heading">Latest Repositories</h3>
      <div className="repo-grid">
        {repos.map(repo => {
          const { id, html_url, name, description, language, stargazers_count } = repo;
          const hasStars = stargazers_count > 0;
          const hasDesc = Boolean(description);
          const hasLang = Boolean(language);

          return (
            <a key={id} href={html_url} target="_blank" rel="noreferrer" className="repo-card">
              <div className="repo-header">
                <span className="repo-name">{name}</span>
                {hasStars && <span className="repo-stars">⭐ {stargazers_count}</span>}
              </div>
              {hasDesc && <p className="repo-desc">{description}</p>}
              {hasLang && <span className="repo-lang">{language}</span>}
            </a>
          )
        })}
      </div>
    </div>
  )
}