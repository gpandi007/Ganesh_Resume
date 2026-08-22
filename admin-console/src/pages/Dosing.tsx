import { useState } from 'react';

export const Dosing = () => {
  const [showOtherLine, setShowOtherLine] = useState(false);

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-6">Dosing Configuration (D4)</h3>

      <form className="space-y-6 max-w-3xl">
        <div className="grid grid-cols-3 gap-4 pb-4 border-b">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
            <select className="w-full border-gray-300 rounded shadow-sm p-2 border">
              <option>United States</option>
              <option>Japan</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Indication</label>
            <select className="w-full border-gray-300 rounded shadow-sm p-2 border">
              <option>UC</option>
              <option>CD</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Pack</label>
            <select className="w-full border-gray-300 rounded shadow-sm p-2 border">
              <option>300mg Vial</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <input type="checkbox" id="wastage" className="rounded text-blue-600 focus:ring-blue-500 h-4 w-4" />
          <label htmlFor="wastage" className="text-sm font-medium text-gray-700">Consider Wastage (D4.2)</label>
        </div>

        <div className="bg-slate-50 p-4 rounded border border-slate-200">
          <h4 className="font-medium mb-3 text-slate-800">Treatment Context (D4.3)</h4>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Line of Therapy</label>
              <select
                className="w-full border-gray-300 rounded shadow-sm p-2 border"
                onChange={(e) => setShowOtherLine(e.target.value === 'other')}
              >
                <option>First Line</option>
                <option>Second Line</option>
                <option value="other">Other</option>
              </select>
            </div>

            {showOtherLine && (
              <div>
                <label className="block text-sm text-gray-600 mb-1">Explain 'Other' (A1.1)</label>
                <input type="text" className="w-full border-gray-300 rounded shadow-sm p-2 border" placeholder="Please specify..." />
              </div>
            )}
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <button type="button" className="bg-blue-600 text-white px-6 py-2 rounded shadow hover:bg-blue-700">
            Save Configuration
          </button>
        </div>
      </form>
    </div>
  );
};
