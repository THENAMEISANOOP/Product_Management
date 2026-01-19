import api from "../api/productApi";
import toast from "react-hot-toast";

export default function EditProduct({ product, refresh, cancel }) {
  if (!product) return null;

  const update = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    if (!formData.get("name")) {
      return toast.error("Product name is required");
    }

    try {
      await api.post(`/products/${product.id}`, formData);
      toast.success(`Updated: ${product.name}`);
      refresh();
      cancel();
    } catch {
      toast.error("Update failed");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 w-full max-w-md p-6 rounded-lg shadow">
        <h3 className="text-xl font-semibold mb-4 dark:text-white">
          Edit Product
        </h3>

        <form onSubmit={update} className="space-y-4">
          <input
            type="text"
            name="name"
            defaultValue={product.name || ""}
            className="w-full px-3 py-2 border rounded focus:ring"
            placeholder="Product name"
            required
          />

          <input
            type="file"
            name="image"
            className="w-full text-sm"
          />

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={cancel}
              className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
