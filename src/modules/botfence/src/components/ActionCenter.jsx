import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { month: 'Jan', success: 65 },
  { month: 'Feb', success: 72 },
  { month: 'Mar', success: 68 },
  { month: 'Apr', success: 80 },
  { month: 'May', success: 85 },
];

const ActionCenter = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">Takedown Success Rate</h3>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Area type="monotone" dataKey="success" stroke="#3b82f6" fill="#dbeafe" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ActionCenter;