const Footer = () => {
  const columns = {
    'Shop and Learn': ['Store', 'Mac', 'iPad', 'iPhone', 'Watch', 'Vision'],
    'Apple Wallet': ['Wallet', 'Apple Pay'],
    'Account': ['Manage Your Apple ID', 'Apple Store Account', 'iCloud.com'],
    'Entertainment': ['Apple One', 'Apple TV+', 'Apple Music', 'Apple Arcade'],
    'Apple Store': ['Find a Store', 'Genius Bar', 'Today at Apple', 'Apple Camp'],
  };

  return (
    <footer className="bg-[#f5f5f7] text-gray-600 text-xs py-10">
      <div className="max-w-screen-lg mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 py-8 border-t">
          {Object.entries(columns).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-semibold text-gray-800 mb-2">{title}</h3>
              <ul>
                {links.map((link) => (
                  <li key={link} className="py-1 hover:underline cursor-pointer">{link}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t pt-4 mt-4 text-center text-gray-500">
          <p>Copyright © 2025 Apple Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;