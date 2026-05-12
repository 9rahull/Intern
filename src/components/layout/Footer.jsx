const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-6xl mx-auto px-4 py-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <h3 className="text-xl font-bold text-white mb-3">
            RoomRent
          </h3>
          <p className="text-sm text-gray-400">
            Find rooms, apartments, and houses easily at the best
            prices.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-white font-semibold mb-3">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li>Home</li>
            <li>Listings</li>
            <li>Add Property</li>
            <li>Login</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-white font-semibold mb-3">
            Support
          </h4>
          <ul className="space-y-2 text-sm">
            <li>Help Center</li>
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-3">
            Contact
          </h4>
          <p className="text-sm">Pokhara, Nepal</p>
          <p className="text-sm">support@roomrent.com</p>
          <p className="text-sm">+977 9800000000</p>
        </div>
      </div>

      <div className="border-t border-gray-800 text-center py-4 text-sm text-gray-500">
        © {new Date().getFullYear()} RoomRent. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
