import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Hero from './components/Hero';
import MapView from './components/MapView';

function App() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    return (
        <Router>
            <Layout sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar}>
                <Routes>
                    <Route path="/" element={<Hero />} />
                    <Route path="/dashboard" element={<MapView />} />
                </Routes>
            </Layout>
        </Router>
    );
}

export default App;
