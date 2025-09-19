import React from "react";

const Navigation = ({ currentPage, setCurrentPage }) => {
  const navItems = [
    { id: "shortener", label: "Shorten URL" },
    { id: "statistics", label: "Statistics" },
  ];

  return (
    <header className="bg-white border-b shadow-sm">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center h-16">
        {/* Logo / Title */}
        <h1 className="text-2xl font-extrabold text-blue-600 tracking-wide">
          🔗 URL Shortener
        </h1>

        {/* Navigation Links */}
        <nav className="flex space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`relative pb-1 text-sm font-medium transition-colors ${
                currentPage === item.id
                  ? "text-blue-600"
                  : "text-gray-600 hover:text-blue-600"
              }`}
            >
              {item.label}
              {/* underline animation */}
              <span
                className={`absolute left-0 -bottom-0.5 h-0.5 w-full transition-transform ${
                  currentPage === item.id
                    ? "bg-blue-600 scale-x-100"
                    : "bg-blue-600 scale-x-0"
                }`}
                style={{ transformOrigin: "left" }}
              />
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Navigation;
