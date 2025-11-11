import NepalFlag from './NepalFlag';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-800 via-blue-900 to-slate-900 text-white py-12 px-4 text-center shadow-2xl relative overflow-hidden">
      <NepalFlag />
      <div className="max-w-4xl mx-auto">
        <div className="mb-3 text-blue-200">
          <span className="text-sm font-semibold uppercase tracking-widest">🇳🇵 Government of Nepal</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-bold mb-3 text-white">
          Nepal E-Government & Cyber Law Portal
        </h1>
        <p className="text-lg md:text-xl opacity-95 text-gray-200 max-w-2xl mx-auto leading-relaxed">
          Explore Nepal's digital governance history, latest initiatives, and comprehensive cyber law framework — with direct links to official government resources.
        </p>
      </div>
    </header>
  );
}
