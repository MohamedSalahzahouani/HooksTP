import React from 'react';
import { ThemeProvider, ThemeToggle } from './context/ThemeContext';
import Time from './components/Time';
import UserList from './components/UserList';

function AppThemes() {
  return (
    <ThemeProvider>
      <div style={{ fontFamily: 'Arial', padding: 20 }}>
        <h1>TP - Hooks React avec Thèmes</h1>
        <ThemeToggle />
        <Time />
        <UserList />
      </div>
    </ThemeProvider>
  );
}

export default AppThemes;