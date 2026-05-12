import { Link } from "react-router-dom";
import { useProperties } from "../context/PropertyContext";

const Dashboard = () => {
  const { properties } = useProperties();

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <Link
            to="/add-property"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            + Add Property
          </Link>
        </div>

        {/* Stats */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-10">
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-gray-500">Total Properties</h3>
            <p className="text-3xl font-bold">{properties.length}</p>
          </div>
        </div>

        {/* Property List */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="p-4">Title</th>
                <th className="p-4">Location</th>
                <th className="p-4">Price</th>
              </tr>
            </thead>
            <tbody>
              {properties.map((property) => (
                <tr
                  key={property.id}
                  className="border-t"
                >
                  <td className="p-4">{property.title}</td>
                  <td className="p-4">{property.location}</td>
                  <td className="p-4">
                    ₹{property.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {properties.length === 0 && (
            <p className="p-6 text-center text-gray-500">
              No properties added yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
