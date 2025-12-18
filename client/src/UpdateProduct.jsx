import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function UpdateProduct() {
  const { id } = useParams();
  const [name, setName] = React.useState('');
  const [price, setPrice] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [quantity, setQuantity] = React.useState('');
  const [manufacturer, setManufacturer] = React.useState('');
  const [date, setDate] = React.useState('');

  useEffect(() => {
    axios.get("http://localhost:3001/getProduct/" + id)
      .then(result => {
        setName(result.data.name);
        setPrice(result.data.price);
        setDescription(result.data.description);
        setQuantity(result.data.quantity);
        setManufacturer(result.data.manufacturer);
        setDate(result.data.date);
      })
      .catch(err => console.log(err));
  }, [id]);

  const Update = (e) => {
    e.preventDefault();
    axios.put("http://localhost:3001/updateProduct/" + id, {
      name,
      price,
      description,
      quantity,
      manufacturer,
      date
    })
      .then(() => {
        window.alert("✅ Your product has been updated successfully!");
      })
      .catch(err => console.log(err));
  };

  return (
    <div className="min-vh-100 bg-light d-flex flex-column">

      <div className="container-fluid bg-dark text-white py-3">
        <div className="container text-center">
          <h2 className="fw-bold mb-1">UPDATE PRODUCT</h2>
          <p className="text-muted mb-0">Modify product details</p>
        </div>
      </div>

      
      <div className="container flex-grow-1 d-flex align-items-center">
        <div className="row justify-content-center w-100">

          <div className="col-lg-9 col-xl-8">
            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-body p-4">

                <form onSubmit={Update}>
                  <div className="row g-3">

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Product Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Price</label>
                      <input
                        type="number"
                        className="form-control"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Quantity</label>
                      <input
                        type="number"
                        className="form-control"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Manufacturer</label>
                      <input
                        type="text"
                        className="form-control"
                        value={manufacturer}
                        onChange={(e) => setManufacturer(e.target.value)}
                      />
                    </div>

                    <div className="col-md-8">
                      <label className="form-label fw-semibold">Description</label>
                      <input
                        type="text"
                        className="form-control"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                      />
                    </div>

                    <div className="col-md-4">
                      <label className="form-label fw-semibold">Date</label>
                      <input
                        type="date"
                        className="form-control"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                      />
                    </div>

                  </div>

                  
                  <div className="d-flex justify-content-end mt-4">
                    <button type="submit" className="btn btn-success px-4">
                      Update Product
                    </button>
                  </div>

                </form>

              </div>
            </div>
          </div>

        </div>
      </div>

    
      <div className="text-center pb-3">
        <Link to="/" className="text-muted text-decoration-none small">
          ← Back to Homepage
        </Link>
      </div>

    </div>
  );
}

export default UpdateProduct;
