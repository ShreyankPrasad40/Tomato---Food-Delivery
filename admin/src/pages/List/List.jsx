import React, { useEffect, useState } from "react";
import "./List.css";
import axios from "axios";
import { toast } from "react-toastify";
import { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";
import { assets } from "../../assets/assets";

const List = ({ url }) => {
  const navigate = useNavigate();
  const { token, admin } = useContext(StoreContext);
  const [list, setList] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState({
    id: "",
    name: "",
    description: "",
    price: "",
    category: "",
    image: "",
    isMostSelling: false
  });
  const [newImage, setNewImage] = useState(false);

  const fetchList = async () => {
    const response = await axios.get(`${url}/api/food/list`);
    if (response.data.success) {
      setList(response.data.data);
    } else {
      toast.error("Error");
    }
  };

  const toggleTrending = async (foodId) => {
    const response = await axios.post(
      `${url}/api/food/toggle-trending`,
      { id: foodId },
      { headers: { token } }
    );
    if (response.data.success) {
      toast.success(response.data.message);
      await fetchList();
    } else {
      toast.error(response.data.message);
    }
  };

  const removeFood = async (foodId) => {
    const response = await axios.post(
      `${url}/api/food/remove`,
      { id: foodId },
      { headers: { token } }
    );
    await fetchList();
    if (response.data.success) {
      toast.success(response.data.message);
    } else {
      toast.error("Error");
    }
  };

  const startEdit = (item) => {
    setEditData({
      id: item._id,
      name: item.name,
      description: item.description,
      price: item.price,
      category: item.category,
      image: item.image,
      isMostSelling: item.is_most_selling || false
    });
    setNewImage(false);
    setEditMode(true);
  };

  const onEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const saveEdit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("id", editData.id);
    formData.append("name", editData.name);
    formData.append("description", editData.description);
    formData.append("price", Number(editData.price));
    formData.append("category", editData.category);
    formData.append("isMostSelling", editData.isMostSelling);
    if (newImage) {
      formData.append("image", newImage);
    }

    const response = await axios.post(`${url}/api/food/update`, formData, { headers: { token } });
    if (response.data.success) {
      toast.success(response.data.message);
      setEditMode(false);
      await fetchList();
    } else {
      toast.error(response.data.message);
    }
  };

  useEffect(() => {
    if (!admin && !token) {
      toast.error("Please Login First");
      navigate("/");
    }
    fetchList();
  }, []);

  return (
    <div className="list add flex-col">
      <p>All Food List</p>
      <div className="list-table">
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Trending</b>
          <b>Action</b>
        </div>
        {list.map((item, index) => {
          return (
            <div key={index} className="list-table-format">
              <img src={`${url}/images/` + item.image} alt="" />
              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>₹{item.price}</p>
              <div 
                className={`trending-toggle ${item.is_most_selling ? "active" : ""}`}
                onClick={() => toggleTrending(item._id)}
                style={{ cursor: 'pointer', textAlign: 'center' }}
              >
                {item.is_most_selling ? 
                  <i className="fa-solid fa-star" style={{ color: 'tomato' }}></i> : 
                  <i className="fa-regular fa-star" style={{ color: '#ccc' }}></i>
                }
              </div>
              <div className="action-btns">
                <p onClick={() => startEdit(item)} className="cursor edit-btn">
                  Edit
                </p>
                <p onClick={() => removeFood(item._id)} className="cursor remove-btn">
                  <i className="fa-regular fa-circle-xmark"></i>
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {editMode && (
        <div className="edit-modal-overlay">
          <div className="edit-modal">
            <div className="edit-modal-header">
              <h2>Edit Food Item</h2>
              <span onClick={() => setEditMode(false)} className="close-btn">&times;</span>
            </div>
            <form onSubmit={saveEdit} className="flex-col">
              <div className="add-img-upload flex-col">
                <p>Upload image (Leave empty to keep current)</p>
                <label htmlFor="image">
                  <img
                    src={newImage ? URL.createObjectURL(newImage) : `${url}/images/${editData.image}`}
                    alt="Current Food Image"
                  />
                </label>
                <input
                  onChange={(e) => setNewImage(e.target.files[0])}
                  type="file"
                  id="image"
                  hidden
                />
              </div>
              <div className="add-product-name flex-col">
                <p>Product name</p>
                <input
                  onChange={onEditChange}
                  value={editData.name}
                  type="text"
                  name="name"
                  required
                />
              </div>
              <div className="add-product-description flex-col">
                <p>Product description</p>
                <textarea
                  onChange={onEditChange}
                  value={editData.description}
                  name="description"
                  rows="4"
                  required
                ></textarea>
              </div>
              <div className="add-category-price">
                <div className="add-category flex-col">
                  <p>Product category</p>
                  <select
                    name="category"
                    required
                    onChange={onEditChange}
                    value={editData.category}
                  >
                    <option value="Salad">Salad</option>
                    <option value="Rolls">Rolls</option>
                    <option value="Deserts">Deserts</option>
                    <option value="Sandwich">Sandwich</option>
                    <option value="Cake">Cake</option>
                    <option value="Pure Veg">Pure Veg</option>
                    <option value="Pasta">Pasta</option>
                    <option value="Noodles">Noodles</option>
                  </select>
                </div>
                <div className="add-price flex-col">
                  <p>Product price</p>
                  <input
                    onChange={onEditChange}
                    value={editData.price}
                    type="Number"
                    name="price"
                    required
                  />
                </div>
              </div>
              <div className="add-most-selling flex-row" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
                <input 
                  type="checkbox" 
                  id="editIsMostSelling" 
                  name="isMostSelling" 
                  checked={editData.isMostSelling}
                  onChange={(e) => setEditData(prev => ({ ...prev, isMostSelling: e.target.checked }))}
                  style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                />
                <label htmlFor="editIsMostSelling" style={{ cursor: 'pointer', color: '#49557e', fontSize: '14px', fontWeight: '500' }}>Most Selling Product</label>
              </div>
              <button type="submit" className="add-btn">
                SAVE CHANGES
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default List;
