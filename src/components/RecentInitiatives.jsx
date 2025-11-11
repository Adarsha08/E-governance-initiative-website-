import Card from './Card';

export default function RecentInitiatives() {
  const initiatives = [
    {
      title: 'Nagarik App',
      description: '25+ citizen services, integrated e-Chalan system (2024–25).',
      icon: '📱'
    },
    {
      title: 'Telemedicine expansion',
      description: 'remote healthcare & guidelines by Nepal Medical Council.',
      icon: '🏥'
    },
    {
      title: 'Cross-border UPI payments',
      description: 'QR interoperability with India, backed by Nepal Rastra Bank & Fonepay.',
      icon: '💳'
    },
    {
      title: 'E-Governance Blueprint (2025)',
      description: 'data protection authority, cybersecurity centers, national data-sharing platform.',
      icon: '📊'
    },
    {
      title: 'National ID (Rastriya Parichaya Patra)',
      description: 'universal digital identity rollout.',
      icon: '🆔'
    }
  ];

  return (
    <Card>
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-700">Recent Initiatives</h2>
        <div className="h-1 w-16 bg-gradient-to-r from-blue-900 to-blue-600 rounded-full mt-3"></div>
      </div>
      <div className="grid gap-4">
        {initiatives.map((initiative, index) => (
          <div key={index} className="flex gap-4 p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200 hover:shadow-md transition-all">
            <div className="text-3xl flex-shrink-0">{initiative.icon}</div>
            <div className="flex-grow">
              <h3 className="font-bold text-blue-900 mb-1">{initiative.title}</h3>
              <p className="text-blue-700 text-sm">{initiative.description}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
