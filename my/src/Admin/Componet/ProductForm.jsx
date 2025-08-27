import React, { useState } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import './ProductForm.css';

function ProductForm() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("men");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("category", category);
    formData.append("price", price);
    formData.append("description", description);
    formData.append("image", imageFile);

    const response = await fetch("http://localhost:5298/api/products", {
      method: "POST",
      body: formData
    });

    if (response.ok) {
      alert("Product added successfully!");
      setName(""); setPrice(""); setDescription(""); setImageFile(null);
    } else {
      alert("Error adding product.");
    }
  };

  return (
    <>
      <Navbar />
      <Sidebar />
      <div className="content-wrapper">
        <section className="content-header">
          <div className="container-fluid">
            <h1>Add Product</h1>
          </div>
        </section>  
        <div className="main-container">
          <div className="form-wrapper">
            <form onSubmit={handleSubmit} className="product-form">
              <input type="text" placeholder="Product Name" value={name} onChange={(e) => setName(e.target.value)} required />
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="men">Men</option>
                <option value="women">Women</option>
                <option value="kids">Kids</option>
              </select>
              <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} required />
              <input type="text" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} required />
              <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} required />
              <button type="submit">Add Product</button>
            </form>
          </div>
        </div>
      </div>
    </>
  );  
}

export default ProductForm;
