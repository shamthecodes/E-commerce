import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Address.css";

function Address() {
  const [addresses, setAddresses] = useState([]);
  const [form, setForm] = useState({
    name: "",
    address: "",
    city: "",
    zip: "",
  });
  const [editIndex, setEditIndex] = useState(null);

  const navigate = useNavigate();

  // Load saved addresses
  useEffect(() => {
    const stored = localStorage.getItem("addresses");
    if (stored) {
      setAddresses(JSON.parse(stored));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // Save address only (first time or edit)
  const saveAddress = () => {
    if (
      !form.name.trim() ||
      !form.address.trim() ||
      !form.city.trim() ||
      !form.zip.trim()
    ) {
      alert("All fields are required");
      return;
    }

    const nameCityRegex = /^[A-Za-z\s]+$/;
    if (!nameCityRegex.test(form.name) || !nameCityRegex.test(form.city)) {
      alert("Please enter valid name and city");
      return;
    }

    const zipRegex = /^[0-9]{4,6}$/;
    if (!zipRegex.test(form.zip)) {
      alert("Please enter a valid zip code");
      return;
    }

    let updated = [...addresses];

    if (editIndex !== null) {
      updated[editIndex] = form;
      setEditIndex(null);
    } else {
      updated.push(form);
    }

    setAddresses(updated);
    localStorage.setItem("addresses", JSON.stringify(updated));

    setForm({ name: "", address: "", city: "", zip: "" });
  };

  // Final purchase using saved address
  const placeOrder = () => {
    navigate("/thank-you");
  };

  const editAddress = (index) => {
    setForm(addresses[index]);
    setEditIndex(index);
  };

  const deleteAddress = (index) => {
    const updated = addresses.filter((_, i) => i !== index);
    setAddresses(updated);
    localStorage.setItem("addresses", JSON.stringify(updated));
  };

  return (
    <div className="address-container">
      <h2>Delivery Address</h2>

      {/* If no address exists, show form */}
      {addresses.length === 0 || editIndex !== null ? (
        <>
          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
          />

          <input
            name="city"
            placeholder="City"
            value={form.city}
            onChange={handleChange}
          />

          <input
            name="zip"
            placeholder="Zip Code"
            value={form.zip}
            onChange={handleChange}
          />

          <button onClick={saveAddress}>
            {editIndex !== null ? "Update Address" : "Save Address"}
          </button>
        </>
      ) : (
        <>
          {/* Show saved address */}
          <div className="address-item">
            <p>
              {addresses[0].name}, {addresses[0].address}, {addresses[0].city} -{" "}
              {addresses[0].zip}
            </p>

            <button onClick={() => editAddress(0)}>Edit Address</button>
            <button onClick={placeOrder}>Place Order</button>
          </div>
        </>
      )}

      <hr />

      {/* Optional: show all addresses */}
      {addresses.length > 1 &&
        addresses.map((item, index) => (
          <div className="address-item" key={index}>
            <p>
              {item.name}, {item.address}, {item.city} - {item.zip}
            </p>
            <button onClick={() => editAddress(index)}>Edit</button>
            <button onClick={() => deleteAddress(index)}>Delete</button>
          </div>
        ))}
    </div>
  );
}

export default Address;
