import React, { useState } from 'react';

export default function SearchBar({ onSearch }){
  const [q, setQ] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(q);
  }

  return (
    <form className="search-wrap" onSubmit={handleSubmit}>
      <input 
        placeholder="Search movies, actors, genres..." 
        value={q} 
        onChange={e => setQ(e.target.value)} 
      />
      <button type="submit">Search</button>
    </form>
  )
}
