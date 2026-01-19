import ProductSkeleton from "./ProductSkeleton";

export default function ProductList({
  products = [],
  loading,
  search,
  setSearch,
  onEdit,
  onDelete,
}) {
  const filtered = products.filter((p) =>
    p?.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
      <div className="flex justify-between mb-4">
        <h3 className="text-lg font-semibold dark:text-white">
          Products
        </h3>

        <input
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-3 py-1 rounded text-sm"
        />
      </div>

      {loading ? (
        <ProductSkeleton />
      ) : filtered.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">
          No products found
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="border rounded p-4 dark:border-gray-700"
            >
              <img
                src={`http://localhost:8000/storage/products/${product.image}`}
                className="h-32 w-full object-cover rounded mb-3"
              />

              <h4 className="font-medium dark:text-white">
                {product.name}
              </h4>

              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => onEdit(product)}
                  className="flex-1 bg-blue-600 text-white py-1 rounded hover:bg-blue-700"
                >
                  Edit
                </button>

                <button
                  onClick={() => onDelete(product.id)}
                  className="flex-1 bg-red-600 text-white py-1 rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
