import { useState, useEffect } from "react";
import { assets, categories } from "../../assets/assets";
import { useAppContext } from "../../context/Appcontext";
import toast from "react-hot-toast";

const MAX_FILE_SIZE_MB = 2; // max 2 MB per image

const AddProduct = () => {
  const { axios } = useAppContext();

  const [files, setFiles] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [offerPrice, setOfferPrice] = useState('');
  const [loading, setLoading] = useState(false);

  // Handle Image Change with file size validation
  const handleImageChange = (e, index) => {
    const file = e.target.files[0];
    const newFiles = [...files];

    if (file) {
      if (file.size / 1024 / 1024 > MAX_FILE_SIZE_MB) {
        toast.error(`File too large! Max ${MAX_FILE_SIZE_MB} MB allowed`);
        newFiles[index] = null; // Clear the file
      } else {
        newFiles[index] = file;
      }
    }

    setFiles(newFiles);
  };

  // Clean up object URLs to prevent memory leaks
  useEffect(() => {
    return () => {
      files.forEach(file => file && URL.revokeObjectURL(file));
    };
  }, [files]);

  // Submit Form
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    try {
      const productData = {
        name,
        description: description.split('\n'),
        category,
        price: Number(price),
        offerPrice: Number(offerPrice)
      };

      const formData = new FormData();
      formData.append('productData', JSON.stringify(productData));

      files.forEach(file => {
        if (file) formData.append('images', file);
      });

      const { data } = await axios.post('/api/product/add', formData);

      if (data.success) {
        toast.success("Product Added Successfully");

        // Reset fields
        files.forEach(file => file && URL.revokeObjectURL(file));
        setFiles([]);
        setName('');
        setDescription('');
        setCategory('');
        setPrice('');
        setOfferPrice('');
      } else {
        toast.error(data.message || "Error adding product");
      }

    } catch (error) {
      console.error(error);
      toast.error("Error submitting form");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-0 mb-16 flex flex-col justify-between bg-white">
      <form
        onSubmit={handleSubmit}
        className="md:p-10 p-4 space-y-5 max-w-lg"
      >

        {/* Images */}
        <div>
          <p className="text-base font-medium">Product Image</p>
          <div className="flex flex-wrap items-center gap-3 mt-2">
            {Array(4).fill('').map((_, index) => (
              <label key={index} htmlFor={`image${index}`}>
                <input
                  accept="image/*"
                  type="file"
                  id={`image${index}`}
                  hidden
                  onChange={(e) => handleImageChange(e, index)}
                />
                <img
                  className="max-w-24 h-20 object-cover cursor-pointer border rounded"
                  src={
                    files[index]
                      ? URL.createObjectURL(files[index])
                      : assets.upload_area
                  }
                  alt="upload"
                />
              </label>
            ))}
          </div>
          <p className="text-gray-500 text-sm mt-1">
            Max file size: {MAX_FILE_SIZE_MB} MB
          </p>
        </div>

        {/* Product Name */}
        <div className="flex flex-col gap-1 max-w-md">
          <label className="text-base font-medium">Product Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Type here"
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 focus:border-indigo-500"
            required
          />
        </div>

        {/* Description */}
        <div className="flex flex-col gap-1 max-w-md">
          <label className="text-base font-medium">Product Description</label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 resize-none focus:border-indigo-500"
            placeholder="Type here"
          />
        </div>

        {/* Category */}
        <div className="flex flex-col gap-1 max-w-md">
          <label className="text-base font-medium">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 text-gray-800 bg-white focus:border-indigo-500"
            required
          >
            <option value="">Select Category</option>
            {categories.map((item, index) => (
              <option key={index} value={item.path}>{item.text}</option>
            ))}
          </select>
        </div>

        {/* Prices */}
        <div className="flex items-center gap-5 flex-wrap">
          <div className="flex-1 flex flex-col gap-1 w-32">
            <label className="text-base font-medium">Product Price</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="0"
              className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 focus:border-indigo-500"
              required
            />
          </div>
          <div className="flex-1 flex flex-col gap-1 w-32">
            <label className="text-base font-medium">Offer Price</label>
            <input
              type="number"
              value={offerPrice}
              onChange={(e) => setOfferPrice(e.target.value)}
              placeholder="0"
              className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 focus:border-indigo-500"
              required
            />
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className={`px-8 py-2.5 text-white font-medium rounded cursor-pointer ${
            loading ? "bg-gray-400" : "bg-indigo-500 hover:bg-indigo-600"
          }`}
        >
          {loading ? 'Adding...' : 'ADD'}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;