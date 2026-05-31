export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-light-cream py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="font-display text-4xl font-bold text-forest-green mb-8">Admin Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Products', value: '24', color: 'bg-blue-500' },
            { label: 'Total Orders', value: '156', color: 'bg-green-500' },
            { label: 'Total Revenue', value: '₹2.5L', color: 'bg-yellow-500' },
            { label: 'Total Users', value: '342', color: 'bg-purple-500' }
          ].map((stat, i) => (
            <div key={i} className={`${stat.color} text-white rounded-lg shadow p-6 text-center`}>
              <p className="mb-2">{stat.label}</p>
              <p className="text-3xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
            <h2 className="font-semibold text-forest-green text-xl mb-4">Management</h2>
            <div className="space-y-3">
              <button className="w-full bg-honey-gold text-forest-green py-2 rounded hover:bg-opacity-90">📦 Manage Products</button>
              <button className="w-full bg-honey-gold text-forest-green py-2 rounded hover:bg-opacity-90">📋 View Orders</button>
              <button className="w-full bg-honey-gold text-forest-green py-2 rounded hover:bg-opacity-90">👥 Manage Users</button>
              <button className="w-full bg-honey-gold text-forest-green py-2 rounded hover:bg-opacity-90">🎟️ Manage Coupons</button>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="font-semibold text-forest-green text-xl mb-4">Recent Activities</h2>
            <div className="space-y-2 text-sm text-gray-600">
              <p>• New order #1234</p>
              <p>• New user registered</p>
              <p>• Inventory updated</p>
              <p>• Payment received</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
