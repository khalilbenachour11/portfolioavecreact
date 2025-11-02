import React from 'react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {new Date().getFullYear()} Khalil Ben Achour— <a href="https://github.com/khalilbenachour11" target="_blank" rel="noreferrer">GitHub</a> · <a href="https://www.linkedin.com/in/khalil-benachour-541003343/" target="_blank" rel="noreferrer">LinkedIn</a></p>
      </div>
    </footer>
  )
}
