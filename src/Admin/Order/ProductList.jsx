import { useState } from "react";
import sampleData from "../../assets/mockData";
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from "react-icons/fi";

const ProductList = () => {
  const [products, setProducts] = useState(sampleData);
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({
    product_id: products.length + 1,
    product_name: "",
    product_Description: "",
    product_price: "",
    product_Category: "",
    product_stockQuentity: "",
    product_RelesedData: "",
    product_image: "",
  });

  const filteredProducts = products.filter((product) =>
    product.product_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddProduct = () => {
    if (!newProduct.product_name || !newProduct.product_price) return;

    setProducts([...products, newProduct]);
    setIsAddModalOpen(false);
    setNewProduct({
      product_id: products.length + 2,
      product_name: "",
      product_Description: "",
      product_price: "",
      product_Category: "",
      product_stockQuentity: "",
      product_RelesedData: "",
      product_image: "",
    });
  };

  const handleDelete = (id) => {
    setProducts(products.filter((product) => product.product_id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center mb-6 gap-2">
        <h1 className="text-2xl font-bold">Product Management</h1>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-2"
        >
          <FiPlus size={16} />
          Add Product
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative mb-6">
        <span className="absolute top-2.5 left-3 text-gray-400">
          <FiSearch />
        </span>
        <input
          type="text"
          className="pl-10 pr-4 py-2 w-full border rounded-md"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
              <tr>
                <th className="p-3">Image</th>
                <th className="p-3">Name</th>
                <th className="p-3 hidden sm:table-cell">Description</th>
                <th className="p-3">Price</th>
                <th className="p-3 hidden md:table-cell">Category</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.product_id} className="border-t hover:bg-gray-50">
                  <td className="p-3">
                    <img
                      src={product.product_image}
                      alt="img"
                      className="h-10 w-10 object-contain rounded"
                    />
                  </td>
                  <td className="p-3 font-medium">{product.product_name}</td>
                  <td className="p-3 hidden sm:table-cell truncate max-w-xs">
                    {product.product_Description}
                  </td>
                  <td className="p-3">₹{product.product_price}</td>
                  <td className="p-3 hidden md:table-cell capitalize">
                    {product.product_Category}
                  </td>
                  <td className="p-3 flex gap-2">
                    <button className="text-blue-600 hover:text-blue-900">
                      <FiEdit2 />
                    </button>
                    <button
                      onClick={() => handleDelete(product.product_id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex justify-center items-center px-4">
          <div className="bg-white rounded-lg w-full max-w-xl p-6 space-y-4 shadow-lg overflow-y-auto max-h-screen">
            <h2 className="text-xl font-semibold">Add New Product</h2>

            <input
              type="text"
              placeholder="Product Name"
              className="w-full border px-4 py-2 rounded"
              value={newProduct.product_name}
              onChange={(e) =>
                setNewProduct({ ...newProduct, product_name: e.target.value })
              }
            />

            <textarea
              placeholder="Description"
              className="w-full border px-4 py-2 rounded"
              rows={3}
              value={newProduct.product_Description}
              onChange={(e) =>
                setNewProduct({ ...newProduct, product_Description: e.target.value })
              }
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="number"
                placeholder="Price ₹"
                className="w-full border px-4 py-2 rounded"
                value={newProduct.product_price}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, product_price: e.target.value })
                }
              />
              <input
                type="number"
                placeholder="Stock Quantity"
                className="w-full border px-4 py-2 rounded"
                value={newProduct.product_stockQuentity}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, product_stockQuentity: e.target.value })
                }
              />
            </div>

            <input
              type="date"
              className="w-full border px-4 py-2 rounded"
              value={newProduct.product_RelesedData}
              onChange={(e) =>
                setNewProduct({ ...newProduct, product_RelesedData: e.target.value })
              }
            />

            <select
              className="w-full border px-4 py-2 rounded"
              value={newProduct.product_Category}
              onChange={(e) =>
                setNewProduct({ ...newProduct, product_Category: e.target.value })
              }
            >
              <option value="">Select Category</option>
              <option value="mask">Mask</option>
              <option value="gloves">Gloves</option>
              <option value="dress">Dress</option>
              <option value="shoes">Shoes</option>
              <option value="sanitizer">Sanitizer</option>
              <option value="eyewear">Eyewear</option>
            </select>

            <input
              type="file"
              accept="image/*"
              className="w-full border px-4 py-2 rounded"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  const imageURL = URL.createObjectURL(file);
                  setNewProduct({ ...newProduct, product_image: imageURL });
                }
              }}
            />
            {newProduct.product_image && (
              <img
                src={newProduct.product_image}
                alt="preview"
                className="h-24 object-contain rounded border"
              />
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="px-4 py-2 border rounded hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleAddProduct}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Add Product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductList;