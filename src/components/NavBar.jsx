export default function NavBar() {
  return (
    <>
      <nav className="fixed left-1/2 top-0 flex w-[80vw] max-w-screen-xl transform -translate-x-1/2 items-center justify-between px-6 py-4">
        <h1 className="text-lg font-medium">Mine Geology Division</h1>
        <ul className="flex space-x-6">
          <li>
            <a
              href="/"
              className="relative block text-gray-900 transition-colors duration-300 hover:text-gray-700"
            >
              Home
              <span className="absolute left-0 bottom-0 h-[2px] w-full bg-orange-600 scale-x-0 transition-transform duration-300 origin-bottom-left hover:scale-x-100"></span>
            </a>
          </li>
          <li>
            <a
              href="/geology"
              className="relative block text-gray-900 transition-colors duration-300 hover:text-gray-700"
            >
              Geology
              <span className="absolute left-0 bottom-0 h-[2px] w-full bg-orange-600 scale-x-0 transition-transform duration-300 origin-bottom-left hover:scale-x-100"></span>
            </a>
          </li>
          <li>
            <a
              href="/geotechnical"
              className="relative block text-gray-900 transition-colors duration-300 hover:text-gray-700"
            >
              Geotechnical
              <span className="absolute left-0 bottom-0 h-[2px] w-full bg-orange-600 scale-x-0 transition-transform duration-300 origin-bottom-left hover:scale-x-100"></span>
            </a>
          </li>
          <li>
            <a
              href="/about"
              className="relative block text-gray-900 transition-colors duration-300 hover:text-gray-700"
            >
              About
              <span className="absolute left-0 bottom-0 h-[2px] w-full bg-orange-600 scale-x-0 transition-transform duration-300 origin-bottom-left hover:scale-x-100"></span>
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
}
