export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white mt-12">
      <div className="max-w-7xl mx-auto p-6 flex justify-between items-center">
        <p className="text-sm">© 2026 HR-APP. All rights reserved.</p>
        <div className="space-x-6 text-sm">
          <a href="#" className="hover:text-yellow-300">Privacy Policy</a>
          <a href="#" className="hover:text-yellow-300">Terms of Service</a>
          <a href="#" className="hover:text-yellow-300">Contact</a>
        </div>
      </div>
    </footer>
  );
}
