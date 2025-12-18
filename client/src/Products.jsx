import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3001")
      .then(result => setProducts(result.data))
      .catch(err => console.log(err));
  }, []);

const handleDelete = (id) => {
  axios.delete("http://localhost:3001/deleteProduct/" + id)
    .then(() => {
      alert("✅ Your product has been deleted");
      window.location.reload();
    })
    .catch(err => console.log(err));
};

  return (
    <div className="min-vh-100 bg-light">

     
      <div className="container-fluid bg-dark text-white py-5">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-md-6">
              <h1 className="fw-bold display-6">
                Smart Product Inventory
              </h1>
              <p className="text-muted mt-3">
                Manage your products, pricing, and stock with enterprise-grade
                efficiency — inspired by Shopify, Amazon & Salesforce dashboards.
              </p>
              <Link to="/create" className="btn btn-success btn-lg mt-3">
                + Add New Product
              </Link>
            </div>

            <div className="col-md-6 text-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/891/891419.png"
                alt="Inventory Illustration"
                className="img-fluid"
                style={{ maxHeight: "260px" }}
              />
            </div>

          </div>
        </div>
      </div>

     
      <div className="container my-5">
        <div className="card shadow-lg border-0 rounded-4">

          <div className="card-header bg-white d-flex justify-content-between align-items-center">
            <h5 className="mb-0 fw-semibold">📦 Product List</h5>
            <span className="text-muted">
              Total Products: <strong>{products.length}</strong>
            </span>
          </div>

          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover align-middle">

                <thead className="table-light">
                  <tr>
                    <th>S.No</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Description</th>
                    <th>Quantity</th>
                    <th>Manufacturer</th>
                    <th>Date</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {products.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="text-center text-muted py-5">
                        No products found. Start by adding your first product.
                      </td>
                    </tr>
                  ) : (
                    products.map((product, index) => (
                      <tr key={product._id}>
                        <td className="fw-semibold">{index + 1}</td>
                        <td className="fw-semibold">{product.name}</td>
                        <td>₹{product.price}</td>
                        <td>{product.description}</td>
                        <td>
                          <span
                            className={`badge ${
                              product.quantity < 10
                                ? "bg-danger"
                                : "bg-success"
                            }`}
                          >
                            {product.quantity}
                          </span>
                        </td>
                        <td>{product.manufacturer}</td>
                        <td>{product.date}</td>
                        <td className="text-center">
                          <Link
                            to={`/update/${product._id}`}
                            className="btn btn-outline-primary btn-sm me-2"
                          >
                            Edit
                          </Link>
                          <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => handleDelete(product._id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>

              </table>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Products;
