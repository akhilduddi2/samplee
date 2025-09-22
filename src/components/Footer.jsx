import React from 'react';

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-dark text-light mt-auto">
      <div className="container py-3 text-center">
        <p className="mb-0"> {year} Teachers App. All rights reserved.</p>
      </div>
    </footer>
  )
}
