import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { productAPI, orderAPI } from "../api";
import { Html5QrcodeScanner } from "html5-qrcode";
import { LanguageContext } from "../context/LanguageContext";
import "./Dashboard.css";

function AdminDashboard() {
  const { user } = useContext(AuthContext);
  const { t } = useContext(LanguageContext);
  const [activeTab, setActiveTab] = useState("products");
  
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  
  const [newProduct, setNewProduct] = useState({ 
    name: "", description: "", price: "", category: "MDF", width: "", height: "", stockArrived: "", barcode: "", image: null 
  });
  const [status, setStatus] = useState("");
  const [scannerOpen, setScannerOpen] = useState(false);
  const [scanResult, setScanResult] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [ordersRes, productsRes] = await Promise.all([
        orderAPI.getAll ? orderAPI.getAll() : { data: [] },
        productAPI.getAll(),
      ]);
      setOrders(ordersRes.data || []);
      setProducts(productsRes.data || []);
    } catch (error) {
      console.error("Failed to fetch admin data", error);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", newProduct.name);
      formData.append("description", newProduct.description);
      formData.append("price", newProduct.price);
      formData.append("category", newProduct.category);
      if(newProduct.width) formData.append("width", newProduct.width);
      if(newProduct.height) formData.append("height", newProduct.height);
      if(newProduct.stockArrived) formData.append("stockArrived", newProduct.stockArrived);
      if(newProduct.barcode) formData.append("barcode", newProduct.barcode);
      if (newProduct.image) {
        formData.append("image", newProduct.image);
      }
      
      await productAPI.create(formData);
      setStatus(t("success_order"));
      setNewProduct({ name: "", description: "", price: "", category: "MDF", width: "", height: "", stockArrived: "", barcode: "", image: null });
      fetchData();
    } catch (error) {
      setStatus(t("error_order"));
    }
  };

  const handleDeleteProduct = async (id) => {
    if(window.confirm("Are you sure?")) {
      try {
        await productAPI.delete(id);
        fetchData();
      } catch (error) {
        console.error("Failed to delete");
      }
    }
  };

  const totalArrived = products.reduce((sum, p) => sum + (p.stockArrived || 0), 0);
  const totalSold = products.reduce((sum, p) => sum + (p.stockSold || 0), 0);
  const currentStock = totalArrived - totalSold;

  const totalRevenue = products.reduce((sum, p) => sum + ((p.stockSold || 0) * p.price), 0);
  const inventoryValue = products.reduce((sum, p) => sum + (((p.stockArrived || 0) - (p.stockSold || 0)) * p.price), 0);

  useEffect(() => {
    if (scannerOpen) {
      const scanner = new Html5QrcodeScanner("reader", { qrbox: { width: 250, height: 250 }, fps: 5 });
      scanner.render(
        async (decodedText) => {
          scanner.clear();
          setScannerOpen(false);
          try {
            const res = await productAPI.getByBarcode(decodedText);
            setScanResult(res.data);
          } catch (err) {
            alert("Not found: " + decodedText);
          }
        },
        (error) => {}
      );
      return () => {
        scanner.clear().catch(e => console.error(e));
      };
    }
  }, [scannerOpen]);

  const handleSellScannedDoor = async () => {
    if(!scanResult) return;
    try {
      await orderAPI.create({
        customerName: "Walk-in",
        phone: "N/A",
        address: "Shop",
        items: [{ product: scanResult._id, quantity: 1, customDimensions: scanResult.dimensions }],
        totalAmount: scanResult.price
      });
      alert(t("success_order"));
      setScanResult(null);
      fetchData();
    } catch (err) {
      alert(t("error_order"));
    }
  };

  return (
    <div className="dashboard-page animate-fade-in container py-4">
      <div className="dashboard-header mb-4">
        <div>
          <h1 className="gold-text">{t("admin_panel")}</h1>
          <div className="tab-nav mt-4" style={{ display: 'flex', gap: '1rem' }}>
            <button className={`btn-outline ${activeTab === 'products' ? 'active' : ''}`} onClick={() => setActiveTab('products')}>{t("tab_inventory")}</button>
            <button className={`btn-outline ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>{t("tab_orders")}</button>
            <button className={`btn-outline ${activeTab === 'accounting' ? 'active' : ''}`} onClick={() => setActiveTab('accounting')}>{t("tab_accounting")}</button>
          </div>
        </div>
        <div className="user-info">
          <button onClick={() => setScannerOpen(true)} className="btn-primary" style={{ marginRight: '1rem' }}>📷 {t("btn_camera")}</button>
          <span>Admin: <strong className="gold-text">{user?.name}</strong></span>
        </div>
      </div>

      <div className="stats-row mb-4">
        <div className="glass-panel stats-card">
          <h3>{t("total_arrived")}</h3>
          <p>{totalArrived}</p>
        </div>
        <div className="glass-panel stats-card">
          <h3>{t("total_sold")}</h3>
          <p>{totalSold}</p>
        </div>
        <div className="glass-panel stats-card">
          <h3>{t("remaining_stock")}</h3>
          <p style={{ color: currentStock < 10 ? '#e74c3c' : 'var(--gold)' }}>{currentStock}</p>
        </div>
      </div>

      {status && <div className="status-message info mb-4">{status}</div>}

      {scannerOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', zIndex: 1000, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div className="glass-panel" style={{ width: '400px', padding: '2rem', textAlign: 'center', background: '#fff', color: '#000' }}>
            <h3 className="mb-4">{t("scan_barcode")}</h3>
            <div id="reader"></div>
            <button className="btn-outline mt-4" style={{ borderColor: 'red', color: 'red' }} onClick={() => setScannerOpen(false)}>{t("close_scanner")}</button>
          </div>
        </div>
      )}

      {scanResult && (
        <div className="glass-panel mb-4" style={{ padding: '2rem', border: '2px solid var(--gold)' }}>
          <h2 className="gold-text mb-4">{t("scanned_door")}</h2>
          <div style={{ display: 'flex', gap: '2rem' }}>
            {scanResult.image && <img src={scanResult.image.startsWith('http') ? scanResult.image : `http://localhost:5000${scanResult.image}`} alt={scanResult.name} style={{ width: '150px', borderRadius: '8px' }} />}
            <div>
              <h3>{scanResult.name}</h3>
              <p>{t("barcode")}: {scanResult.barcode}</p>
              <p>{t("price")}: {scanResult.price.toLocaleString()} UZS</p>
              <p>{t("dimensions")}: {scanResult.dimensions}</p>
              <p>{t("in_stock")}: {scanResult.stockArrived - scanResult.stockSold}</p>
              <button onClick={handleSellScannedDoor} className="btn-primary mt-4">{t("mark_sold")}</button>
              <button onClick={() => setScanResult(null)} className="btn-outline mt-4 ml-2" style={{ marginLeft: '1rem' }}>{t("cancel")}</button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'products' && (
        <div className="dashboard-grid">
          <div className="dashboard-card glass-panel">
            <h2 className="gold-text mb-4">{t("add_door")}</h2>
            <form onSubmit={handleAddProduct}>
              <div className="form-group">
                <label>{t("door_name")}</label>
                <input type="text" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>{t("desc")}</label>
                <textarea value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} required rows="2" />
              </div>
              
              <div className="form-row" style={{ display: 'flex', gap: '1rem' }}>
                <div className="form-group" style={{ flex: 1 }}>
                  <label>{t("width")}</label>
                  <input type="number" value={newProduct.width} onChange={e => setNewProduct({...newProduct, width: e.target.value})} />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label>{t("height")}</label>
                  <input type="number" value={newProduct.height} onChange={e => setNewProduct({...newProduct, height: e.target.value})} />
                </div>
              </div>

              <div className="form-row" style={{ display: 'flex', gap: '1rem' }}>
                <div className="form-group" style={{ flex: 1 }}>
                  <label>{t("initial_stock")}</label>
                  <input type="number" value={newProduct.stockArrived} onChange={e => setNewProduct({...newProduct, stockArrived: e.target.value})} required />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label>{t("barcode_hint")}</label>
                  <input type="text" value={newProduct.barcode} onChange={e => setNewProduct({...newProduct, barcode: e.target.value})} />
                </div>
              </div>

              <div className="form-row" style={{ display: 'flex', gap: '1rem' }}>
                <div className="form-group" style={{ flex: 1 }}>
                  <label>{t("price")} (UZS)</label>
                  <input type="number" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} required />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label>{t("material")}</label>
                  <select value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})}>
                    <option value="MDF">MDF</option>
                    <option value="Wood">Wood</option>
                    <option value="Iron">Iron</option>
                    <option value="Glass">Glass</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>{t("upload_img")}</label>
                <input type="file" accept="image/*" onChange={e => setNewProduct({...newProduct, image: e.target.files[0]})} />
              </div>
              <button type="submit" className="btn-primary w-100">{t("btn_add_door")}</button>
            </form>
          </div>

          <div className="dashboard-card glass-panel">
            <h2 className="gold-text">{t("current_catalog")}</h2>
            <div className="list-container">
              {products.map(p => (
                <div key={p._id} className="list-item">
                  {p.image && <img src={p.image.startsWith('http') ? p.image : `http://localhost:5000${p.image}`} alt={p.name} className="item-img" />}
                  <div className="item-details">
                    <strong>{p.name}</strong>
                    <span className="gold-text block">{(p.price || 0).toLocaleString()} UZS</span>
                    <span className="text-secondary block">{p.category} | {p.dimensions} | {t("barcode")}: {p.barcode}</span>
                    <div className="item-badges">
                      <span>{t("arrived")}: <strong className="gold-text">{p.stockArrived || 0}</strong></span>
                      <span>{t("sold")}: <strong style={{color: '#e74c3c'}}>{p.stockSold || 0}</strong></span>
                      <span>{t("stock")}: <strong>{(p.stockArrived || 0) - (p.stockSold || 0)}</strong></span>
                    </div>
                  </div>
                  <button onClick={() => handleDeleteProduct(p._id)} className="btn-sm-danger">{t("delete")}</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'accounting' && (
        <div className="dashboard-grid">
          <div className="dashboard-card glass-panel" style={{ gridColumn: '1 / -1' }}>
            <div className="stats-row mb-4">
              <div className="glass-panel stats-card" style={{ border: '1px solid var(--gold)' }}>
                <h3>{t("total_revenue")}</h3>
                <p style={{ color: '#2ecc71', fontSize: '2rem' }}>{totalRevenue.toLocaleString()} UZS</p>
              </div>
              <div className="glass-panel stats-card" style={{ border: '1px solid var(--gold)' }}>
                <h3>{t("inventory_value")}</h3>
                <p style={{ fontSize: '2rem' }}>{inventoryValue.toLocaleString()} UZS</p>
              </div>
            </div>

            <h2 className="gold-text mb-4">{t("tab_accounting")}</h2>
            <div className="list-container" style={{ maxHeight: '600px' }}>
              {products.map(p => {
                const sold = p.stockSold || 0;
                const arrived = p.stockArrived || 0;
                const left = arrived - sold;
                const rev = sold * p.price;
                return (
                  <div key={p._id} className="list-item accounting-list-item">
                    <div className="accounting-item-left">
                      {p.image && <img src={p.image.startsWith('http') ? p.image : `http://localhost:5000${p.image}`} alt={p.name} className="item-img accounting-img" />}
                      <div>
                        <strong>{p.name}</strong>
                        <div className="text-secondary accounting-stats-text">
                          <span style={{ color: '#3498db' }}>{t("arrived")}: {arrived} {t("pieces")}</span> | 
                          <span style={{ color: '#e74c3c', marginLeft: '0.5rem' }}>{t("sold")}: {sold} {t("pieces")}</span> | 
                          <span style={{ color: '#2ecc71', marginLeft: '0.5rem' }}>{t("stock")}: {left} {t("pieces")}</span>
                        </div>
                      </div>
                    </div>
                    <div className="accounting-item-right">
                      <span className="text-secondary" style={{ fontSize: '0.8rem', display: 'block' }}>{t("revenue_from")}</span>
                      <strong className="gold-text">{rev.toLocaleString()} UZS</strong>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
