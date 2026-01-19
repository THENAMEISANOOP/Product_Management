import { useEffect, useState } from "react";
import api from "./api/productApi";
import toast from "react-hot-toast";

import AddProduct from "./components/AddProduct";
import ProductList from "./components/ProductList";
import DarkModeToggle from "./components/DarkModeToggle";
import DeleteModal from "./components/DeleteModal";
import EditProduct from "./components/EditProduct";

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const [dark, setDark] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const load = async () => {
    try {
      setLoading(true);
      const res = await api.get("/products");
      setProducts(res.data || []);
    } catch {
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  const remove = async () => {
    try {
      await api.delete(`/products/${deleteId}`);
      toast.success("Product deleted");
      setDeleteId(null);
      load();
    } catch {
      toast.error("Delete failed");
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-6">
        <div className="max-w-6xl mx-auto space-y-6">

          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold dark:text-white">
              Product CRUD
            </h1>
            <DarkModeToggle dark={dark} setDark={setDark} />
          </div>

          <AddProduct refresh={load} />

          <ProductList
            products={products}
            loading={loading}
            search={search}
            setSearch={setSearch}
            page={page}
            setPage={setPage}
            onDelete={(id) => setDeleteId(id)}
            onEdit={(product) => setEditingProduct(product)}
          />

          {editingProduct && (
            <EditProduct
              product={editingProduct}
              refresh={load}
              cancel={() => setEditingProduct(null)}
            />
          )}

          {deleteId && (
            <DeleteModal
              onCancel={() => setDeleteId(null)}
              onConfirm={remove}
            />
          )}

        </div>
      </div>
    </div>
  );
}
