
import { useSocket } from '../context/SocketContext';
import { Activity } from 'lucide-react';

export const Dashboard = () => {
  const { isConnected } = useSocket();

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Admin Console Dashboard</h2>
        <p className="text-gray-600">
          Centralized configuration for P&R Data Platforms. Changes made here synchronize across PostgreSQL and Databricks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow border-t-4 border-blue-500">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-700">Live Synchronization (A1.0)</h3>
            <Activity className={isConnected ? "text-green-500" : "text-red-500"} />
          </div>
          <p className="text-sm text-gray-600 mb-2">
            Status: <span className={`font-bold ${isConnected ? "text-green-600" : "text-red-600"}`}>
              {isConnected ? "Connected to WebSocket" : "Offline"}
            </span>
          </p>
          <p className="text-xs text-gray-500">
            When configurations are updated, changes are pushed instantly to connected React dashboards via WebSocket invalidation.
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow border-t-4 border-purple-500">
          <h3 className="font-semibold text-gray-700 mb-4">Database Federation</h3>
          <p className="text-sm text-gray-600">
            <strong>PostgreSQL</strong> stores these configurations and Row Level Security. <br/><br/>
            <strong>Databricks</strong> accesses them in real-time via Query Federation, preventing data duplication.
          </p>
        </div>
      </div>
    </div>
  );
};
