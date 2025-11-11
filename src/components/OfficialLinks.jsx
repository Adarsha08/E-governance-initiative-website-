import Card from './Card';

export default function OfficialLinks() {
  const links = [
    { title: 'Nagarik App (Citizen Services)', url: 'https://nagarikapp.gov.np/', icon: '📱' },
    { title: 'Nepal Government Portal', url: 'https://www.nepal.gov.np/', icon: '🏛️' },
    { title: 'Office of PM & Council of Ministers', url: 'https://www.opmcm.gov.np/', icon: '👔' },
    { title: 'Ministry of Communication & IT', url: 'https://mocit.gov.np/', icon: '📡' },
    { title: 'Department of IT (DoIT)', url: 'https://doit.gov.np/', icon: '💻' },
    { title: 'Nepal Rastra Bank', url: 'https://www.nrb.org.np/', icon: '🏦' },
    { title: 'Citizen Portal / National ID', url: 'https://citizenportal.donidcr.gov.np/en', icon: '🆔' },
    { title: 'Integrated Data Management Center (IDMC)', url: 'https://idmc.gov.np/', icon: '📊' },
    { title: 'Traffic Police / e-Challan', url: 'https://traffic.nepalpolice.gov.np/notices/63/', icon: '🚔' }
  ];

  return (
    <Card>
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-700">Official Links</h2>
        <div className="h-1 w-16 bg-gradient-to-r from-blue-900 to-blue-600 rounded-full mt-3"></div>
      </div>
      <div className="space-y-2">
        {links.map((link, index) => (
          <a
            key={index}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 py-3 px-4 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-900 rounded-lg font-semibold hover:from-blue-800 hover:to-blue-900 hover:text-white transition-all transform hover:translate-x-1 border border-blue-200 hover:border-blue-500 shadow-sm hover:shadow-md"
          >
            <span className="text-xl">{link.icon}</span>
            <span className="text-sm flex-grow">{link.title}</span>
            <span className="text-sm opacity-70 group-hover:opacity-100">→</span>
          </a>
        ))}
      </div>
    </Card>
  );
}
