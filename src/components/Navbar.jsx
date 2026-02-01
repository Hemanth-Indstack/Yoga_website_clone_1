import React, { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setOpen(false);
  };

  return (
    <>
      {/* TOP BAR */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <img
            src="https://tse4.mm.bing.net/th/id/OIP.QS8R9j4HbDu5xCzqAM4s3wHaEK?rs=1&pid=ImgDetMain&o=7&rm=3"
            alt="Yoga Logo"
            className="h-10"
          />

          <button
            className="font-bold uppercase text-xl"
            onClick={() => setOpen(true)}
          >
            ☰
          </button>
        </div>
      </header>

      {/* OFF-CANVAS MENU */}
      {open && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
          <button
            className="absolute top-8 right-8 text-white text-3xl"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>

          <nav className="flex flex-col gap-8 text-white text-2xl font-mont">
            <button onClick={() => scrollTo("hero")}>Yoga</button>
            <button onClick={() => scrollTo("community")}>Community</button>
            <button onClick={() => scrollTo("classes")}>Classes</button>
            <button onClick={() => scrollTo("events")}>Events</button>
            <button onClick={() => scrollTo("contact")}>Contact</button>
          </nav>
        </div>
      )}
    </>
  );
}
