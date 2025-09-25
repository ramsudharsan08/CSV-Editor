import React from 'react';
import '../styles/App.css';

function Layout({ children }) {
  return (
    <div className="app-layout">
      <header>
        <h1>📚 Book CSV Editor</h1>
      </header>
      <main>{children}</main>
      <footer>
        <small>Made with React &mdash; {new Date().getFullYear()}</small>
      </footer>
    </div>
  );
}

export default Layout;
