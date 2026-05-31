export default function UserDashboard() {
  return (
    <div className="min-h-screen bg-light-cream py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="font-display text-4xl font-bold text-forest-green mb-8">My Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Orders', value: '12' },
            { label: 'Total Spent', value: '₹12,500' },
            { label: 'Wishlist Items', value: '5' },
            { label: 'Loyalty Points', value: '1,250' }
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-lg shadow p-6 text-center">
              <p className="text-gray-600 mb-2">{stat.label}</p>
              <p className="font-display text-3xl font-bold text-honey-gold">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="font-semibold text-forest-green text-xl mb-4">Recent Orders</h2>
              <p className="text-gray-600">No orders yet</p>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="font-semibold text-forest-green text-xl mb-4">Quick Links</h2>
            <ul className="space-y-2">
              <li><a href="#" className="text-honey-gold hover:underline">My Profile</a></li>
              <li><a href="#" className="text-honey-gold hover:underline">My Addresses</a></li>
              <li><a href="#" className="text-honey-gold hover:underline">My Wishlist</a></li>
              <li><a href="#" className="text-honey-gold hover:underline">Help & Support</a></li>
              <li><a href="#" className="text-honey-gold hover:underline">Logout</a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
