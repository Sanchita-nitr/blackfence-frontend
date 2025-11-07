import { Sparkles } from 'lucide-react';

function AIRecommendations() {
  const recommendations = [
    'Force password resets for 200 employees exposed in malware logs.',
    '40% of leaks also appear in credential stuffing attempts in @BotFence',
    'Malware logs indicate a high prevalence of infections on devices running an outdated version of Java Runtime Environment (JRE).',
    'Analysis of the leaked "Autofill" data suggests a high number of users storing weak or default passwords for critical services.',
    '95% of the compromised hosts are located in the Bangalore office network (VLAN 10.x.x.x)',
     'Force password resets for 200 employees exposed in malware logs.',
    '40% of leaks also appear in credential stuffing attempts in @BotFence',
   
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 font-inter ">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-4 h-4 text-purple-600" />
        <h2 className="text-sm font-semibold text-purple-600">AI Recommendations</h2>
      </div>
      
      <div className="space-y-3 max-h-[420px] overflow-x-scroll">
        {recommendations.map((rec, index) => (
          <div 
            key={index} 
            className="bg-gray-50 rounded-md p-4 shadow-sm border-2"
          >
            <p className="font-inter text-semibold italic text-md leading-5 tracking-normal">
              {rec}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AIRecommendations;