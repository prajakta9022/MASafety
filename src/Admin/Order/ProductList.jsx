// import { useState } from "react";
// import sampleData from "../../assets/mockData";
// import { FiPlus, FiEdit2, FiTrash2, FiSearch } from "react-icons/fi";

// const ProductList = () => {
//   const [products, setProducts] = useState(sampleData);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [isAddModalOpen, setIsAddModalOpen] = useState(false);
//   const [newProduct, setNewProduct] = useState({
//     product_id: products.length + 1,
//     product_name: "",
//     product_Description: "",
//     product_price: 0,
//     product_Category: "",
//     product_stockQuentity: 0,
//     product_RelesedData: 0,
//     product_image: "",
//   });

//   // Filter products based on search
//   const filteredProducts = products.filter((product) =>
//     product.product_name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const handleAddProduct = () => {
//     setProducts([...products, newProduct]);
//     setIsAddModalOpen(false);
//     // Reset form
//     setNewProduct({
//       product_id: products.length + 2,
//       product_name: "",
//       product_Description: "",
//       product_price: 0,
//       product_Category: "",
//       product_stockQuentity: 0,
//       product_RelesedData: 0,
//       product_image: "",
//     });
//   };

//   const handleDelete = (id) => {
//     setProducts(products.filter((product) => product.product_id !== id));
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 p-3 sm:p-4 md:p-6">
//       <div className="max-w-7xl mx-auto">
//         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4 sm:mb-6">
//           <h1 className="text-xl sm:text-2xl font-bold">Product Management</h1>
//           <button
//             onClick={() => setIsAddModalOpen(true)}
//             className="bg-blue-600 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-md flex items-center gap-1 sm:gap-2 hover:bg-blue-700 transition text-sm sm:text-base"
//           >
//             <FiPlus size={16} /> Add Product
//           </button>
//         </div>

//         {/* Search Bar */}
//         <div className="relative mb-4 sm:mb-6">
//           <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//             <FiSearch className="text-gray-400" size={16} />
//           </div>
//           <input
//             type="text"
//             placeholder="Search products..."
//             className="pl-9 sm:pl-10 w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm sm:text-base"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//         </div>

//         {/* Products Table - Mobile View */}
//         <div className="sm:hidden space-y-3">
//           {filteredProducts.map((product) => (
//             <div
//               key={product.product_id}
//               className="bg-white rounded-lg shadow p-3"
//             >
//               <div className="flex items-start gap-3">
//                 <img
//                   src={product.product_image}
//                   alt={product.product_name}
//                   className="h-12 w-12 object-contain rounded"
//                 />
//                 <div className="flex-1">
//                   <div className="flex justify-between items-start">
//                     <h3 className="font-medium text-sm sm:text-base">
//                       {product.product_name}
//                     </h3>
//                     <div className="flex gap-2">
//                       <button className="text-blue-600 hover:text-blue-900">
//                         <FiEdit2 size={16} />
//                       </button>
//                       <button
//                         onClick={() => handleDelete(product.product_id)}
//                         className="text-red-600 hover:text-red-900"
//                       >
//                         <FiTrash2 size={16} />
//                       </button>
//                     </div>
//                   </div>
//                   <p className="text-gray-600 text-xs line-clamp-2 mt-1">
//                     {product.product_Description}
//                   </p>
//                   <div className="flex justify-between items-center mt-2">
//                     <span className="font-medium text-sm">
//                       ₹{product.product_price.toLocaleString()}
//                     </span>
//                     <span className="text-yellow-500 text-sm">
//                       {product.product_star} ★
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Products Table - Desktop View */}
//         <div className="hidden sm:block bg-white rounded-lg shadow-md overflow-hidden">
//           <div className="overflow-x-auto">
//             <table className="w-full min-w-[600px]">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="px-3 sm:px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     Image
//                   </th>
//                   <th className="px-3 sm:px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     Product
//                   </th>
//                   <th className="px-3 sm:px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
//                     Description
//                   </th>
//                   <th className="px-3 sm:px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     Price
//                   </th>
//                   <th className="px-3 sm:px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     Cateory
//                   </th>
//                   <th className="px-3 sm:px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     Actions
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-200">
//                 {filteredProducts.map((product) => (
//                   <tr key={product.product_id} className="hover:bg-gray-50">
//                     <td className="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap">
//                       <img
//                         src={product.product_image}
//                         alt={product.product_name}
//                         className="h-10 w-10 object-contain"
//                       />
//                     </td>
//                     <td className="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap">
//                       <div className="font-medium text-sm">
//                         {product.product_name}
//                       </div>
//                     </td>
//                     <td className="px-3 sm:px-4 md:px-6 py-4 max-w-xs hidden md:table-cell">
//                       <div className="text-gray-600 text-sm truncate">
//                         {product.product_Description}
//                       </div>
//                     </td>
//                     <td className="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap text-sm">
//                       ₹{product.product_price.toLocaleString()}
//                     </td>
//                     <td className="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap">
//                       <div className="flex items-center text-sm">
//                         <span className="text-yellow-500 mr-1">
//                           {product.product_star}
//                         </span>
//                         ★
//                       </div>
//                     </td>
//                     <td className="px-3 sm:px-4 md:px-6 py-4 whitespace-nowrap text-sm font-medium">
//                       <div className="flex gap-2">
//                         <button className="text-blue-600 hover:text-blue-900">
//                           <FiEdit2 size={16} />
//                         </button>
//                         <button
//                           onClick={() => handleDelete(product.product_id)}
//                           className="text-red-600 hover:text-red-900"
//                         >
//                           <FiTrash2 size={16} />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>

//       {/* Add Product Modal */}
//       {isAddModalOpen && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden">
//             <div className="px-6 py-5 border-b">
//               <h2 className="text-xl font-semibold text-gray-800">
//                 🛒 Add New Product
//               </h2>
//             </div>
//             <div className="px-6 py-5 space-y-5 max-h-[80vh] overflow-y-auto">
//               {/* Product Name */}
//               <div>
//                 <label className="block text-gray-700 font-medium mb-1">
//                   Product Name
//                 </label>
//                 <input
//                   type="text"
//                   className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   value={newProduct.product_name}
//                   onChange={(e) =>
//                     setNewProduct({
//                       ...newProduct,
//                       product_name: e.target.value,
//                     })
//                   }
//                 />
//               </div>

//               {/* Description */}
//               <div>
//                 <label className="block text-gray-700 font-medium mb-1">
//                   Description
//                 </label>
//                 <textarea
//                   rows={3}
//                   className="w-full px-4 py-2 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   value={newProduct.product_Description}
//                   onChange={(e) =>
//                     setNewProduct({
//                       ...newProduct,
//                       product_Description: e.target.value,
//                     })
//                   }
//                 />
//               </div>

//               {/* Price + Rating */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-gray-700 font-medium mb-1">
//                     Price (₹)
//                   </label>
//                   <input
//                     type="number"
//                     className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     value={newProduct.product_price}
//                     onChange={(e) =>
//                       setNewProduct({
//                         ...newProduct,
//                         product_price: Number(e.target.value),
//                       })
//                     }
//                   />
//                 </div>
//               </div>

//               {/* Category + Stock + Date */}
//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-gray-700 font-medium mb-1">
//                     Category
//                   </label>
//                   <select
//                     className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     value={newProduct.product_Category}
//                     onChange={(e) =>
//                       setNewProduct({
//                         ...newProduct,
//                         product_Category: e.target.value,
//                       })
//                     }
//                   >
//                     <option value="">Select category</option>
//                     <option value="mask">Mask</option>
//                     <option value="gloves">Gloves</option>
//                     <option value="dress">Dress</option>
//                     <option value="shoes">Shoes</option>
//                     <option value="sanitizer">Sanitizer</option>
//                     <option value="eyewear">Eyewear</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-gray-700 font-medium mb-1">
//                     Stock Quantity
//                   </label>
//                   <input
//                     type="number"
//                     className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     value={newProduct.product_stockQuentity}
//                     onChange={(e) =>
//                       setNewProduct({
//                         ...newProduct,
//                         product_stockQuentity: Number(e.target.value),
//                       })
//                     }
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-gray-700 font-medium mb-1">
//                     Released Date
//                   </label>
//                   <input
//                     type="date"
//                     className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     value={newProduct.product_RelesedData}
//                     onChange={(e) =>
//                       setNewProduct({
//                         ...newProduct,
//                         product_RelesedData: e.target.value,
//                       })
//                     }
//                   />
//                 </div>
//               </div>

//               {/* Image Upload */}
//               <div>
//                 <label className="block text-gray-700 font-medium mb-1">
//                   Product Image
//                 </label>
//                 <input
//                   type="file"
//                   accept="image/*"
//                   className="w-full px-4 py-2 border border-gray-300 rounded-md"
//                   onChange={(e) => {
//                     const file = e.target.files[0];
//                     if (file) {
//                       const imageURL = URL.createObjectURL(file);
//                       setNewProduct({
//                         ...newProduct,
//                         product_image: imageURL,
//                       });
//                     }
//                   }}
//                 />
//                 {newProduct.product_image && (
//                   <img
//                     src={newProduct.product_image}
//                     alt="Preview"
//                     className="mt-3 h-28 rounded-md object-contain border"
//                   />
//                 )}
//               </div>
//             </div>

//             {/* Buttons */}
//             <div className="px-6 py-4 border-t flex justify-end gap-3 bg-gray-50">
//               <button
//                 onClick={() => setIsAddModalOpen(false)}
//                 className="px-4 py-2 border border-gray-300 text-gray-600 rounded-md hover:bg-gray-100"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleAddProduct}
//                 className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
//               >
//                 Add Product
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ProductList;\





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
      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
            <tr>
              <th className="p-3">Image</th>
              <th className="p-3">Name</th>
              <th className="p-3">Description</th>
              <th className="p-3">Price</th>
              <th className="p-3">Category</th>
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
                <td className="p-3">{product.product_name}</td>
                <td className="p-3 truncate max-w-xs">{product.product_Description}</td>
                <td className="p-3">₹{product.product_price}</td>
                <td className="p-3 capitalize">{product.product_Category}</td>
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

      {/* Add Product Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex justify-center items-center px-4">
          <div className="bg-white rounded-lg w-full max-w-xl p-6 space-y-4 shadow-lg">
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
