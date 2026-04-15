import { useState } from 'react';

export default function SearchBar({ onSearch, loading }) {
  const [input, setInput] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = input.trim();
    if (trimmed) onSearch(trimmed);
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter GitHub username..."
        value={input}
        onChange={e => setInput(e.target.value)}
        autoFocus
      />
      <button type="submit" disabled={loading || !input.trim()}>
        {loading ? 'Searching...' : 'Search'}
      </button>
    </form>
  )
}