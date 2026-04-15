export default function ProfileCard({ user }) {
  const name = user.name || user.login;
  const bio = user.bio;
  const location = user.location;
  const avatarUrl = user.avatar_url;
  const login = user.login;
  const htmlUrl = user.html_url;
  const publicRepos = user.public_repos;
  const followers = user.followers;
  const following = user.following;

  return (
    <div className="profile-card">
      <div className="profile-header">
        <img
          src={avatarUrl}
          alt={login}
          className="avatar"
        />
        <div className="profile-info">
          <h2>{name}</h2>
          <p className="username">@{login}</p>
          {bio && <p className="bio">{bio}</p>}
          {location && (
            <p className="location">📍 {location}</p>
          )}
        </div>
      </div>

      <div className="profile-stats">
        <div className="stat">
          <span className="stat-value">{publicRepos}</span>
          <span className="stat-label">Repos</span>
        </div>
        <div className="stat">
          <span className="stat-value">{followers}</span>
          <span className="stat-label">Followers</span>
        </div>
        <div className="stat">
          <span className="stat-value">{following}</span>
          <span className="stat-label">Following</span>
        </div>
      </div>

      {htmlUrl && (
  <a href={htmlUrl} target="_blank" rel="noreferrer" className="profile-link">
    View on GitHub →
  </a>
)}
    </div>
  )
}