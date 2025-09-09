// src/pages/HomePage.jsx
import React, { useState, useEffect } from 'react'; // useEffect is imported but not yet used, which is fine
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import SearchBar from "../components/SearchBar.jsx";
import RecipeList from "../components/RecipeList.jsx";

function HomePage() {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchResults, setSearchResults] = useState([]);
    const [searchTerm, setSearchTerm] = useState(""); // State for the search bar input

    const handleSearchTermChange = (value) => {
        setSearchTerm(value);
    };

    const fetchRecipes = async () => {
        try {
            const API_URL = `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`;
            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            console.log(data)

            if (data.meals === null) {
                setError('Sorry, no recipes were found :(. Please try again.');
                setSearchResults([]);
            } else {
                setSearchResults(data.meals);
                setError(null);
            }
        } catch (err) {
            console.error("Error fetching recipes:", err);
            setError("Failed to fetch recipes. Please check your internet connection or try again later.");
            setSearchResults([]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSearchSubmit = () => {
        if (searchTerm.trim() === "") {
            console.log("Search term is empty. Not performing search.");
            return;
        }

        setIsLoading(true);
        setError(null);
        setSearchResults([]);

        fetchRecipes();
    };

    return (
        <div>
            <h1>Recipe Finder Home (Search & Results)</h1>
            <p>This is where the SearchBar, RecipeList, LoadingSpinner, and ErrorMessage will go.</p>

            {/* Render SearchBar component and pass props */}
            <SearchBar
                searchTerm={searchTerm}
                onSearchTermChange={handleSearchTermChange}
                onSearchSubmit={handleSearchSubmit}
            />

            {/* Conditional rendering for LoadingSpinner */}
            {isLoading && <LoadingSpinner />}

            {/* Conditional rendering for ErrorMessage */}
            {error && <ErrorMessage message={error} />}

            {/* Conditional rendering for the initial message */}
            {!isLoading && !error && searchResults.length === 0 && (
                <p style={{ textAlign: 'center', marginTop: '20px' }}>
                    Start by searching for your favorite recipes!
                </p>
            )}

            {!isLoading && !error && searchResults.length > 0 && (<RecipeList recipes={searchResults}/> )}
        </div>
    );
}

export default HomePage;
