import React from 'react';
import { Routes, Route } from 'react-router-dom';
import TopBar from './components/TopBar';
import UserList from './components/UserList';
import UserDetail from './components/UserDetail';
import UserPhotos from './components/UserPhotos';
import {
  ThemeProvider,
  createTheme,
  CssBaseline
} from '@mui/material';
import './App.css';

const theme = createTheme();

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="App">
        <TopBar />
        <div style={{ display: 'flex', minHeight: 'calc(100vh - 64px)' }}>
          <div style={{ width: '250px', borderRight: '1px solid #eee', padding: '20px', overflowY: 'auto' }}>
            <UserList />
          </div>
          <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
            <Routes>
              <Route path="/users" element={<UserList />} />
              <Route path="/users/:userId" element={<UserDetail />} />
              <Route path="/photos/:userId" element={<UserPhotos />} />
              <Route path="/" element={<div style={{ padding: '40px', textAlign: 'center' }}><h2>Welcome to Photo Sharing App</h2></div>} />
            </Routes>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
