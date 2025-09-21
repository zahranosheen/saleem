export default function HomePage() {
  return (
    <div className="text-center">
      {/* Hero Section */}
      <h1 className="text-4xl font-bold mb-4">Welcome to Notebook World</h1>
      <p className="text-lg mb-6">
        Premium notebooks for students, professionals, and creatives. 
        Organize your ideas with style!
      </p>
      <img
        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
        alt="Notebooks"
        className="mx-auto rounded-lg shadow-lg w-96 mb-6"
      />

      {/* Featured Notebooks */}
      <h2 className="text-2xl font-semibold mb-4">Featured Notebooks</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="border p-4 rounded-lg shadow hover:shadow-lg">
          <h3 className="font-bold">Classic Notebook</h3>
          <p className="text-gray-600">Lined pages for daily notes</p>
        </div>
        <div className="border p-4 rounded-lg shadow hover:shadow-lg">
          <h3 className="font-bold">Grid Notebook</h3>
          <p className="text-gray-600">Perfect for sketches & graphs</p>
        </div>
        <div className="border p-4 rounded-lg shadow hover:shadow-lg">
          <h3 className="font-bold">Leather Bound</h3>
          <p className="text-gray-600">Durable & premium quality</p>
        </div>
        <div className="border p-4 rounded-lg shadow hover:shadow-lg">
          <h3 className="font-bold">Pocket Notebook</h3>
          <p className="text-gray-600">Carry anywhere, anytime</p>
        </div>
      </div>
    </div>
  );
}
