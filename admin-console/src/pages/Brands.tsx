
import { useQuery } from '@tanstack/react-query';

// Mock function representing an API call to the backend
const fetchBrands = async () => {
  // In reality, this hits the Python/Node API connected to Postgres
  return [
    { id: 1, name: 'Entyvio', molecule: 'Vedolizumab', isTakeda: true },
    { id: 2, name: 'Ninlaro', molecule: 'Ixazomib', isTakeda: true },
    { id: 3, name: 'CompetitorX', molecule: 'MoleculeX', isTakeda: false },
  ];
};

export const Brands = () => {
  // The queryKey 'brands' is what Socket.io invalidates to cause a live update (A1.0)
  const { data, isLoading } = useQuery({ queryKey: ['brands'], queryFn: fetchBrands });

  if (isLoading) return <div>Loading brands...</div>;

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-medium text-gray-900">Brands & Molecules Configuration (B2)</h3>
        <button className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700 transition">
          Add Brand
        </button>
      </div>

      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b-2 border-gray-200">
            <th className="py-3 px-4 font-semibold text-sm text-gray-700">Brand Name</th>
            <th className="py-3 px-4 font-semibold text-sm text-gray-700">Molecule</th>
            <th className="py-3 px-4 font-semibold text-sm text-gray-700">Takeda Product?</th>
            <th className="py-3 px-4 font-semibold text-sm text-gray-700">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data?.map((brand) => (
            <tr key={brand.id} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="py-3 px-4 text-sm text-gray-800">{brand.name}</td>
              <td className="py-3 px-4 text-sm text-gray-800">{brand.molecule}</td>
              <td className="py-3 px-4 text-sm">
                <span className={`px-2 py-1 rounded text-xs ${brand.isTakeda ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                  {brand.isTakeda ? 'Yes' : 'No'}
                </span>
              </td>
              <td className="py-3 px-4 text-sm">
                <button className="text-blue-600 hover:underline mr-3">Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
