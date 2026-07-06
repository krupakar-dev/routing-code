export default function Footer() {
  return (
    <footer className="border-t bg-gray-50 mt-16">
      <div className="max-w-7xl mx-auto px-8 py-6 flex flex-col sm:flex-row items-center justify-between">
        <p className="text-gray-800 text-sm">
          © {new Date().getFullYear()} MyApp. All rights reserved.
        </p>

        <p className="text-gray-500 text-sm mt-2 sm:mt-0">
          Made with ❤️ in India
        </p>
      </div>
    </footer>
  );
}