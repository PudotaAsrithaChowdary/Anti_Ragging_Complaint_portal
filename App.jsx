import { useState, useEffect } from 'react';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.body.className = theme === 'dark' ? 'dark' : '';
  }, [theme]);

  return (
    <main className="app-shell">
      <button
        className="theme-button"
        type="button"
        onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
      >
        Toggle Theme
      </button>
      <h1>Anti-Ragging Complaint Portal</h1>
      <nav className="link-list">
        <a href="student_login.html">Student Login</a>
        <a href="admin_login.html">Admin Login</a>
      </nav>
    </main>
  );
}

export default App;
