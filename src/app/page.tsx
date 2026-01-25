import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Navbar est maintenant dans layout.tsx */}

      {/* Main Content - Search Section */}
      <main className="flex-grow">
        <div className="max-w-[1000px] mx-auto px-4 pt-16 pb-12">

          {/* Search Box Container */}
          <div className="bg-white p-2 rounded-lg">
            <form className="flex flex-col md:flex-row gap-4 items-center shadow-[0_4px_12px_rgba(0,0,0,0.1)] border border-[#d4d2d0] p-3 rounded-lg">

              {/* Input: Quoi */}
              <div className="flex-1 w-full relative group">
                <label className="block text-xs font-bold text-[#2d2d2d] ml-1 mb-1">Quoi</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Intitulé de poste, mots-clés ou entreprise"
                    className="w-full pl-2 pr-4 py-2 text-[#2d2d2d] placeholder-gray-500 focus:outline-none text-base font-normal"
                  />
                  <div className="absolute right-0 top-1/2 -translate-y-1/2">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="hidden md:block w-px h-10 bg-[#d4d2d0]"></div>

              {/* Input: Où */}
              <div className="flex-1 w-full relative">
                <label className="block text-xs font-bold text-[#2d2d2d] ml-1 mb-1">Où</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Ville, wilaya ou code postal"
                    className="w-full pl-2 pr-4 py-2 text-[#2d2d2d] placeholder-gray-500 focus:outline-none text-base font-normal"
                  />
                  <div className="absolute right-0 top-1/2 -translate-y-1/2">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Search Button */}
              <button
                type="submit"
                className="w-full md:w-auto px-6 py-3 bg-[#2557a7] text-white font-bold rounded-md hover:bg-[#0f4094] transition-colors text-base"
              >
                Rechercher
              </button>
            </form>
          </div>

          {/* Recent Searches / Suggestions */}
          <div className="mt-16 text-center">
            <h2 className="text-xl font-bold text-[#2d2d2d] mb-6">Recherches populaires</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {['Développeur Web', 'Marketing', 'Comptabilité', 'Ressources Humaines', 'Ingénieur', 'Commercial', 'Stage PFE'].map((tag) => (
                <a
                  key={tag}
                  href="#"
                  className="px-4 py-2 bg-[#f3f2f1] text-[#2d2d2d] font-bold text-sm rounded-md hover:bg-[#e4e2e0] transition-colors flex items-center gap-2"
                >
                  <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  {tag}
                </a>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer Simple */}
      <footer className="bg-white border-t border-[#e4e2e0] py-8 mt-auto">
        <div className="max-w-[1100px] mx-auto px-4">
          <div className="flex flex-wrap gap-6 text-sm text-[#595959] mb-4">
            <a href="#" className="hover:underline">Carrières</a>
            <a href="#" className="hover:underline">Qui sommes-nous</a>
            <a href="#" className="hover:underline">Aide</a>
            <a href="#" className="hover:underline">Presse</a>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-[#595959]">
            <span>© {new Date().getFullYear()} DZ-Stagiaire</span>
            <a href="#" className="hover:underline">Accessibilité</a>
            <a href="#" className="hover:underline">Confidentialité</a>
            <a href="#" className="hover:underline">Cookies</a>
            <a href="#" className="hover:underline">Conditions d'utilisation</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
