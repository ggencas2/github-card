import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar.jsx';
import ProfileCard from './components/ProfileCard.jsx';
import RepoList from './components/RepoList.jsx';
import './index.css';

export default function App() {
  const [username, setUsername] = useState('ggencas2');
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // fetch user + repos whenever username changes
  useEffect(() => {
    if (!username) return;

    const controller = new AbortController();

    async function fetchGitHub() {
      setLoading(true);
      setError(null);
      setUser(null);
      setRepos([]);

      try {
        // fetch user and repos in parallel
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`,
            { signal: controller.signal }),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`,
            { signal: controller.signal })
        ]);

        if (!userRes.ok) {
          throw new Error(
            userRes.status === 404
              ? `User "${username}" not found`
              : 'Failed to fetch user'
          );
        }

        const [userData, reposData] = await Promise.all([
          userRes.json(),
          reposRes.json()
        ]);

        setUser(userData);
        setRepos(reposData);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchGitHub();
    return () => controller.abort();
  }, [username]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>GitHub Profile</h1>
      </header>

      <main className="app-main">
        <SearchBar onSearch={setUsername} loading={loading} />

        {/* loading state */}
        {loading && (
          <div className="status">
            <div className="spinner" />
            <p>Loading profile...</p>
          </div>
        )}

        {/* error state */}
        {error && !loading && (
          <div className="status error">
            <p>⚠️ {error}</p>
          </div>
        )}

        {/* success state */}
        {user && !loading && (
          <>
            <ProfileCard user={user} />
            <RepoList repos={repos} />
          </>
        )}

        {/* empty state */}
        {!user && !loading && !error && (
          <div className="status">
            <p>Search for a GitHub username above</p>
          </div>
        )}
      </main>
    </div>
  )
}