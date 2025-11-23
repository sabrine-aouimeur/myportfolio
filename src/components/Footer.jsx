"use client"

import { useContext } from "react"
import ThemeContext from "../context/ThemeContext.jsx"
import "./Footer.css"

export default function Footer() {
  const { themes } = useContext(ThemeContext)

  return (
    <footer className="footer" style={{ borderTopColor: themes.primary }}>
      <div className="footer-container">
        <div className="footer-line" style={{ backgroundColor: themes.primary }} />
        <div className="footer-content">
          <p>© 2025 Alex Chen. All rights reserved.</p>
          <div className="footer-links">
            <a href="#" style={{ color: themes.primary }}>
              Privacy
            </a>
            <a href="#" style={{ color: themes.primary }}>
              Terms
            </a>
            <a href="#" style={{ color: themes.primary }}>
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
