import React from 'react';

function SearchBar({ searchTerm, onSearchTermChange, onSearchSubmit }) {
    const handleSubmit = (event) => {
        event.preventDefault();
        onSearchSubmit();
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Search for recipes..."
                value={searchTerm}
                onChange={(event) => onSearchTermChange(event.target.value)}
            />
            <button type="submit">Search</button> {/* Button to submit the form */}
        </form>
    );
}

export default SearchBar;
