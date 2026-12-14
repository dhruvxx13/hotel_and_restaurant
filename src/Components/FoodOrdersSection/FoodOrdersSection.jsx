import React, { useEffect, useState } from "react";

export default function FoodOrdersSection() {
  const [orders, setOrders] = useState([]);
  const [menuItems, setMenuItems] = useState([]);

  const fetchData = async () => {
    try {
      const orderRes = await fetch("http://localhost/elite_escape/api/get_food_orders.php");
      const orderData = await orderRes.json();
      if (Array.isArray(orderData)) {
        // Paid orders ko list se hide/remove rakhein
        const activeOrders = orderData.filter(
          (order) => String(order.status || order.order_status || "").toLowerCase() !== "paid"
        );
        setOrders(activeOrders);
      }

      const menuRes = await fetch("http://localhost/elite_escape/api/menu_stock.php");
      const menuData = await menuRes.json();
      if (Array.isArray(menuData)) setMenuItems(menuData);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await fetch("http://localhost/elite_escape/api/update_order_status.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });

      if (newStatus === "Paid") {
        // Paid karte hi row ko turant remove karein
        setOrders((prev) => prev.filter((order) => order.id !== id));
      } else {
        fetchData();
      }
    } catch (err) {
      console.error("Status update error:", err);
    }
  };

  const handleAvailabilityChange = async (id, nextValue) => {
    await fetch("http://localhost/elite_escape/api/menu_stock.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, is_available: Number(nextValue) }),
    });
    fetchData();
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Website Food Orders */}
      <div style={{ background: "#fff", padding: "20px", borderRadius: "10px", border: "1px solid #e5dccb" }}>
        <h3 style={{ marginBottom: "15px", color: "#2c1e16" }}>Website Food Orders</h3>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead>
            <tr style={{ background: "#f5ebd9", color: "#2c1e16" }}>
              <th style={{ padding: "10px" }}>ID</th>
              <th style={{ padding: "10px" }}>Target</th>
              <th style={{ padding: "10px" }}>Items</th>
              <th style={{ padding: "10px" }}>Bill</th>
              <th style={{ padding: "10px" }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ padding: "12px", color: "#666" }}>
                  No food orders yet.
                </td>
              </tr>
            ) : (
              orders.map((order) => {
                const currentStatus = order.status || order.order_status || "Pending";
                return (
                  <tr key={order.id} style={{ borderBottom: "1px solid #eee" }}>
                    <td style={{ padding: "10px" }}>#{order.id}</td>
                    <td style={{ padding: "10px" }}>{order.target || order.order_target}</td>
                    <td style={{ padding: "10px" }}>{order.items || order.items_summary}</td>
                    <td style={{ padding: "10px" }}>
                      ₹{Number(order.bill ?? order.total_bill ?? 0).toFixed(2)}
                    </td>
                    <td style={{ padding: "10px" }}>
                      <select
                        value={currentStatus}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        style={{ padding: "5px 10px", borderRadius: "5px", border: "1px solid #ccc" }}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Preparing">Preparing</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Paid">Paid</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Menu Stock Control */}
      <div style={{ background: "#fff", padding: "20px", borderRadius: "10px", border: "1px solid #e5dccb" }}>
        <h3 style={{ marginBottom: "15px", color: "#2c1e16" }}>Menu Stock Control</h3>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead>
            <tr style={{ background: "#f5ebd9", color: "#2c1e16" }}>
              <th style={{ padding: "10px" }}>Dish</th>
              <th style={{ padding: "10px" }}>Price</th>
              <th style={{ padding: "10px" }}>Availability</th>
            </tr>
          </thead>
          <tbody>
            {menuItems.map((item) => (
              <tr key={item.id} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "10px" }}>{item.item_name}</td>
                <td style={{ padding: "10px" }}>₹{Number(item.price).toFixed(2)}</td>
                <td style={{ padding: "10px" }}>
                  <select
                    value={Number(item.is_available)}
                    onChange={(e) => handleAvailabilityChange(item.id, e.target.value)}
                    style={{ padding: "5px 10px", borderRadius: "5px", border: "1px solid #ccc" }}
                  >
                    <option value={1}>Available</option>
                    <option value={0}>Unavailable</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}