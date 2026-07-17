import { useState } from "react";
import { Link } from "react-router-dom"; // Import Link for SPA routing

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Match the href paths exactly to your <Route path="..." /> setup in App.jsx
  const navLinks = [
    { label: "about", href: "/about" },
    { label: "skills", href: "/skills" },
    { label: "projects", href: "/projects" },
    { label: "contact", href: "/contact" },
  ];

  // Force-download PDF directly as binary data to bypass Edge's PDF viewer
  const handleDownload = (e) => {
    e.preventDefault();
    
    const fileUrl = "/resume.pdf"; 
    const fileName = "Bivash_Pandey_Resume.pdf";

    fetch(fileUrl)
      .then((response) => {
        if (!response.ok) {
          throw new Error("File could not be found. Make sure resume.pdf is in your public/ folder.");
        }
        return response.blob();
      })
      .then((blob) => {
        const blobUrl = window.URL.createObjectURL(blob);
        const tempLink = document.createElement("a");
        tempLink.href = blobUrl;
        tempLink.setAttribute("download", fileName);
        document.body.appendChild(tempLink);
        tempLink.click();
        
        // Clean up
        document.body.removeChild(tempLink);
        window.URL.revokeObjectURL(blobUrl);
      })
      .catch((error) => {
        console.error("Direct download failed, falling back:", error);
        // Fallback: If fetch fails, try to open the standard path
        window.location.href = fileUrl;
      });
  };

  return (
    <>
      {/* ── Navbar ── */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 sm:px-10 py-5 border-b border-[#2A2C30]/80 backdrop-blur-sm bg-[#0E0F11]/90">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-md bg-[#FF8A3D] text-[#0E0F11] font-display font-bold flex items-center justify-center text-sm">BP</span>
          <span className="font-mono text-sm text-[#F5F3EE] tracking-wide">bivash.dev</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 font-mono text-xs text-[#8A8F98]">
          {navLinks.map((l) => (
            <Link key={l.label} to={l.href} className="hover:text-[#F5F3EE] transition-colors">
              {l.label}
            </Link>
          ))}
          
          {/* Direct trigger button */}
          <button
            onClick={handleDownload}
            className="font-mono text-xs px-4 py-2 border border-[#FF8A3D] text-[#FF8A3D] rounded hover:bg-[#FF8A3D] hover:text-[#0E0F11] transition-colors cursor-pointer"
          >
            resume ↓
          </button>
        </nav>

        <button onClick={() => setMenuOpen(v => !v)} className="md:hidden flex flex-col gap-1.5 p-2" aria-label="Toggle menu">
          {menuOpen
            ? <span className="font-mono text-lg text-[#F5F3EE] leading-none">✕</span>
            : (<><span className="w-6 h-[1.5px] bg-[#F5F3EE]" /><span className="w-6 h-[1.5px] bg-[#F5F3EE]" /></>)
          }
        </button>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed top-[73px] left-0 right-0 z-50 md:hidden flex flex-col px-6 py-4 border-b border-[#2A2C30] bg-[#101113] font-mono text-sm text-[#8A8F98]">
          {navLinks.map((l) => (
            <Link 
              key={l.label} 
              to={l.href} 
              onClick={() => setMenuOpen(false)}
              className="py-3 border-b border-[#1A1B1E] last:border-0 hover:text-[#F5F3EE] transition-colors"
            >
              {l.label}
            </Link>
          ))}
          
          {/* Direct trigger button in mobile menu */}
          <button 
            onClick={(e) => {
              handleDownload(e);
              setMenuOpen(false);
            }}
            className="mt-3 py-2.5 px-4 border border-[#FF8A3D] text-[#FF8A3D] rounded text-center hover:bg-[#FF8A3D] hover:text-[#0E0F11] transition-colors cursor-pointer"
          >
            resume ↓
          </button>
        </div>
      )}
    </>
  );
}