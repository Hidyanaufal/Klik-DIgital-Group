import logo from "../assets/logo.png"; 

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full h-18 bg-black/80 backdrop-blur-xl border-b border-white/10">

      <div className="h-full px-8 flex justify-between items-center">
        
        {/* Logo */}
        <a href="#" className="flex items-center group">
          <img 
            src={logo} 
            alt="Logo" 
            className="h-40 w-auto transition-transform duration-300 group-hover:scale-110"
          />
        </a>

        {/* Menu */}
        <ul className="flex items-center space-x-10 text-white font-bold text-sm">

          <li className="relative group">
            <a href="#" className="hover:text-blue-500 transition">
              Home
            </a>
          </li>

          <li className="relative group">
            <a href="#news" className="hover:text-blue-500 transition">
              News
            </a>
          </li>

          {/* DROPDOWN ABOUT US */}
          <li className="relative group cursor-pointer">

            <a href="#" className="hover:text-blue-500 transition">
              About Us
            </a>

            {/* Underline */}
            <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>

            {/* Dropdown */}
            <div className="absolute top-8 left-0 hidden group-hover:block bg-black/95 border border-white/10 rounded-xl p-3 min-w-[180px] shadow-xl">

              <a 
                href="#" 
                className="block px-4 py-2 rounded-lg hover:bg-white/10 transition"
              >
                Company Profile
              </a>

              <a 
                href="#" 
                className="block px-4 py-2 rounded-lg hover:bg-white/10 transition"
              >
                Our Team
              </a>

              <a 
                href="#" 
                className="block px-4 py-2 rounded-lg hover:bg-white/10 transition"
              >
                Vision & Mission
              </a>

            </div>
          </li>

          <li className="relative group">
            <a href="#" className="hover:text-blue-500 transition">
              Products & Service
            </a>
          </li>

          <li className="relative group">
            <a href="#contact" className="hover:text-blue-500 transition">
              Contact Us
            </a>
          </li>

        </ul>

      </div>
    </nav>
  )
}

export default Navbar;