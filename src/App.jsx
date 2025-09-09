// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Import the new page components
import HomePage from './pages/HomePage';
import RecipeDetailPage from './pages/RecipeDetailPage';

function App() {
    return (
        <>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/recipe/:id" element={<RecipeDetailPage />} />
            </Routes>
        </>
    );
}

export default App;
