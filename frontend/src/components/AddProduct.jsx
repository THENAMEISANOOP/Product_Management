import api from "../api/productApi";
import toast from "react-hot-toast";

export default function AddProduct({ refresh }) {
  const submit = async (e) => {
    e.preventDefault();

    const name = e.target.name.value.trim();
    const image = e.target.image.files[0];

    if (!name) return toast.error("Product name required");
    if (!image) return toast.error("Image required");

    const data = new FormData();
    data.append("name", name);
    data.append("image", image);

    try {
      await api.post("/products", data);
      toast.success("Product added successfully");
      refresh();
      e.target.reset();
    } catch {
      toast.error("Failed to add product");
    }
  };

  return (
    <form
      onSubmit={submit}
      className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow w-full max-w-md mx-auto"
    >
      <h2 className="text-xl font-semibold mb-4 dark:text-white">
        Add Product
      </h2>

      <input
        name="name"
        placeholder="Product name"
        className="w-full mb-3 p-2 border rounded focus:outline-none focus:ring"
      />

      <input
        type="file"
        name="image"
        className="w-full mb-4 text-sm"
      />

      <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
        Add Product
      </button>
    </form>
  );
}
