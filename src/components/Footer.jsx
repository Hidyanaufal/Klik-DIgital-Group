import logo from '../assets/logo.png'

function Footer() {
  return (
    <footer id="contact" className="bg-black/80  text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-10 grid gap-10 md:grid-cols-2 lg:grid-cols-4">

        {/* Brand */}
        <div>
            <img 
                src={logo} 
                alt="Klik Digital" 
                className="h-30 mb-2"
            />

            <p className="text-gray-400">
                Menyediakan layanan terbaik dengan kualitas tinggi untuk kebutuhan acara Anda.
            </p>
        </div>


        {/* Menu */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Menu</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#" className="hover:text-white">Tentang</a></li>
            <li><a href="#" className="hover:text-white">Layanan</a></li>
            <li><a href="#" className="hover:text-white">Kontak</a></li>
          </ul>
        </div>

        {/* Layanan */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Layanan</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Catering Acara</a></li>
            <li><a href="#" className="hover:text-white">Catering Pernikahan</a></li>
            <li><a href="#" className="hover:text-white">Catering Kantor</a></li>
            <li><a href="#" className="hover:text-white">Custom Menu</a></li>
          </ul>
        </div>

        {/* Kontak */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Kontak</h3>
          <p className="mb-2">📧 info@email.com</p>
          <p className="mb-2">📱 0812-3456-7890</p>
          <p className="mb-4">📍 Indonesia</p>

          {/* Social Media */}
          <div className="flex space-x-4">
            <a href="https://instagram.com/klikdigitalgroup.official" className="hover:text-white">Instagram</a>
            {/* <a href="#" className="hover:text-white">Facebook</a> */}
            <a href="https://tiktok.com/@klikdigitalofficial" className="hover:text-white">TikTok</a>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 text-center py-4 text-sm text-gray-400">
        © 2026 Nama Website. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
