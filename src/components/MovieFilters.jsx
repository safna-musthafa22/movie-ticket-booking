import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const languages = ['English', 'Hindi', 'English 7D', 'Japanese', 'Punjabi', 'Gujarati', 'Malayalam', 'Nepali', 'Telugu'];
const genres = ['Action', 'Comedy', 'Thriller', 'Horror', 'Romance', 'Sci-Fi'];
const formats = ['2D', '3D', 'IMAX', '4DX'];

// Note: This is a placeholder component. Actual filtering logic (state management) 
// would reside in App.jsx and be passed down via props.
export default function MovieFilters({ onFilterChange, onSearch }) {
    const [selectedLangs, setSelectedLangs] = useState([]);
    const [selectedGenres, setSelectedGenres] = useState([]);
    const [selectedFormats, setSelectedFormats] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');

    const navigate = useNavigate();

    const handleToggle = (list, setList, item) => {
        const newList = list.includes(item)
            ? list.filter(i => i !== item)
            : [...list, item];
        setList(newList);
        // In a real app, you would call onFilterChange here
        // onFilterChange({ languages: newList, genres: selectedGenres, formats: selectedFormats });
    };

    const handleClear = (setList) => {
        setList([]);
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        onSearch(searchQuery);
    };

    return (
        <div className="filter-sidebar">
            
            {/* 1. Search Bar (Moved from original SearchBar.jsx) */}
            <form className="search-wrap" onSubmit={handleSearchSubmit} style={{marginBottom: '20px'}}>
                <input
                    type="text"
                    placeholder="Search movies..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{ background: 'var(--glass)' }}
                />
                <button type="submit">Search</button>
            </form>

            <div className="filter-group">
                <div className="filter-header">
                    <h4>Languages</h4>
                    <button className="clear-btn" onClick={() => handleClear(setSelectedLangs)}>Clear</button>
                </div>
                <div className="filter-tags">
                    {languages.map(lang => (
                        <button
                            key={lang}
                            className={selectedLangs.includes(lang) ? 'selected' : ''}
                            onClick={() => handleToggle(selectedLangs, setSelectedLangs, lang)}
                        >
                            {lang}
                        </button>
                    ))}
                </div>
            </div>

            <div className="filter-group">
                <div className="filter-header">
                    <h4>Genres</h4>
                    <button className="clear-btn" onClick={() => handleClear(setSelectedGenres)}>Clear</button>
                </div>
                <div className="filter-tags">
                    {genres.map(genre => (
                        <button
                            key={genre}
                            className={selectedGenres.includes(genre) ? 'selected' : ''}
                            onClick={() => handleToggle(selectedGenres, setSelectedGenres, genre)}
                        >
                            {genre}
                        </button>
                    ))}
                </div>
            </div>

            <div className="filter-group" style={{borderBottom: 'none'}}>
                <div className="filter-header">
                    <h4>Format</h4>
                    <button className="clear-btn" onClick={() => handleClear(setSelectedFormats)}>Clear</button>
                </div>
                <div className="filter-tags">
                    {formats.map(format => (
                        <button
                            key={format}
                            className={selectedFormats.includes(format) ? 'selected' : ''}
                            onClick={() => handleToggle(selectedFormats, setSelectedFormats, format)}
                        >
                            {format}
                        </button>
                    ))}
                </div>
            </div>

            <button 
                className="browse-cinemas-btn"
                onClick={() => alert("Browsing by Cinemas is not implemented yet!")}
            >
                Browse by Cinemas
            </button>
        </div>
    );
}