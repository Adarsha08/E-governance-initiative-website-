import Card from './Card';

export default function TimelineCard() {
  const timelineEvents = [
    {
      period: '1971–1974',
      description: 'IBM 1401 census computer & data processing center established.',
      icon: '🖥️'
    },
    {
      period: '1982–1985',
      description: 'Distribution of PCs to government offices.',
      icon: '💻'
    },
    {
      period: '1992',
      description: 'Computer Association of Nepal (CAN) founded to coordinate ICT efforts.',
      icon: '🤝'
    },
    {
      period: '2000–2001',
      description: 'IT Policy 2000 & National Information Technology Center (NITC) formed.',
      icon: '📋'
    },
    {
      period: '2003',
      description: 'High Level Commission for Information Technology (HLCIT) created under the Prime Minister.',
      icon: '⚙️'
    }
  ];

  return (
    <Card>
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-700">Timeline of E-Government Initiatives</h2>
        <div className="h-1 w-16 bg-gradient-to-r from-blue-900 to-blue-600 rounded-full mt-3"></div>
      </div>
      <div className="space-y-4">
        {timelineEvents.map((event, index) => (
          <div key={index} className="flex gap-4 pb-4 border-b border-gray-200 last:border-b-0 last:pb-0 hover:bg-blue-50 p-3 rounded-lg transition-colors">
            <div className="text-3xl flex-shrink-0">{event.icon}</div>
            <div className="flex-grow">
              <div className="font-bold text-blue-600 text-lg">{event.period}</div>
              <div className="text-gray-700 mt-1">{event.description}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
