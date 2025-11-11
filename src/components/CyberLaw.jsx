import Card from './Card';

export default function CyberLaw() {
  const cybercrimes = [
    { crime: 'Intellectual property theft & privacy breach', icon: '🔐' },
    { crime: 'Image tampering and impersonation', icon: '📸' },
    { crime: 'Email fraud and ransom scams', icon: '📧' },
    { crime: 'Pornography and cyberbullying', icon: '⚠️' },
    { crime: 'Forgery, online gambling, sextortion, child trafficking', icon: '🚫' }
  ];

  return (
    <Card>
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-700">Cyber Law in Nepal</h2>
        <div className="h-1 w-16 bg-gradient-to-r from-blue-900 to-blue-600 rounded-full mt-3"></div>
      </div>
      
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-5 rounded-lg mb-6 border-l-4 border-blue-900">
        <p className="text-blue-900">
          <b className="text-blue-900">Electronic Transaction Act (ETA)</b> — regulates e-banking, e-commerce, and digital records.
          It recognized and penalized cybercrimes such as hacking, fraud, and data theft.
          Originated from IT Policy 2000 and HLCIT recommendations.
        </p>
      </div>

      <div>
        <h3 className="text-xl font-bold text-gray-800 mb-4">Major Cybercrimes</h3>
        <div className="grid gap-3">
          {cybercrimes.map((item, index) => (
            <div key={index} className="flex gap-3 p-3 bg-red-50 rounded-lg border border-red-200 hover:bg-red-100 transition-colors">
              <span className="text-2xl flex-shrink-0">{item.icon}</span>
              <span className="text-gray-700">{item.crime}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
