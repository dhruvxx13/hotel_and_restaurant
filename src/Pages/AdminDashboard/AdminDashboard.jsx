import React, { useEffect, useState } from "react";

const API_BASE = "http://localhost/elite_escape/api";

export default function AdminDashboard({ onLogout }) {
  const [bookings, setBookings] = useState([]);
  const [orders, setOrders] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [roomsCount, setRoomsCount] = useState({ available: 10, total: 10 });
  const [revenue, setRevenue] = useState({ roomRevenue: 0, totalRevenue: 0 });
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");

  const loadDashboardData = async () => {
    try {
      const [ordersRes, menuRes, dashRes] = await Promise.allSettled([
        fetch(`${API_BASE}/get_food_orders.php`, { credentials: "include" }),
        fetch(`${API_BASE}/menu_stock.php`, { credentials: "include" }),
        fetch(`${API_BASE}/admin_dashboard.php`, { credentials: "include" }),
      ]);

      let allFoodOrders = [];
      if (ordersRes.status === "fulfilled" && ordersRes.value.ok) {
        const orderJson = await ordersRes.value.json();
        if (Array.isArray(orderJson)) {
          allFoodOrders = orderJson;
          // Paid orders ko table se remove rakhein
          const activeFoodOrders = orderJson.filter(
            (o) => String(o.status || o.order_status || "").toLowerCase() !== "paid"
          );
          setOrders(activeFoodOrders);
        }
      }

      if (menuRes.status === "fulfilled" && menuRes.value.ok) {
        const menuJson = await menuRes.value.json();
        if (Array.isArray(menuJson)) {
          setMenuItems(menuJson);
        }
      }

      if (dashRes.status === "fulfilled" && dashRes.value.ok) {
        const dashJson = await dashRes.value.json();
        if (dashJson?.success) {
          const allBookings = Array.isArray(dashJson.bookings) ? dashJson.bookings : [];
          // Checked-Out bookings ko table se remove rakhein
          const activeBookings = allBookings.filter(
            (b) => String(b.booking_status || "").toLowerCase() !== "checked-out"
          );
          setBookings(activeBookings);

          if (Array.isArray(dashJson.rooms) && dashJson.rooms.length > 0) {
            const total = dashJson.rooms.length;
            const avail = dashJson.rooms.filter(
              (r) => String(r.status || "").toLowerCase() === "available"
            ).length;
            setRoomsCount({ available: avail, total });
          } else {
            setRoomsCount({
              available: dashJson.stats?.available_rooms ?? 10,
              total: dashJson.stats?.total_rooms ?? 10,
            });
          }

          const roomRev = Number(
            dashJson.stats?.room_revenue ??
              allBookings.reduce((sum, b) => sum + Number(b.room_total || b.total_amount || 0), 0)
          );
          const foodRev = allFoodOrders.reduce(
            (sum, o) => sum + Number(o.bill ?? o.total_bill ?? 0),
            0
          );

          setRevenue({
            roomRevenue: roomRev,
            totalRevenue: Number(dashJson.stats?.total_revenue ?? roomRev + foodRev),
          });
        }
      }
    } catch (err) {
      console.error("Dashboard load error:", err);
      setNotice("XAMPP server se data load karne mein dikkat aayi.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
    const timer = setInterval(loadDashboardData, 5000);
    return () => clearInterval(timer);
  }, []);

  // Room Check-Out handler: Checked-Out hote hi row remove hogi
  const handleCheckout = async (booking) => {
    setNotice("");
    try {
      const res = await fetch(`${API_BASE}/admin_dashboard.php`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          booking_id: booking.id,
          room_id: booking.room_id,
          booking_status: "Checked-Out",
        }),
      });
      const data = await res.json();
      setNotice(data.message || `Booking #${booking.id} Checked-Out.`);

      // Table se row turant remove karein
      setBookings((prev) => prev.filter((item) => item.id !== booking.id));
      loadDashboardData();
    } catch {
      setNotice("Check-Out update karne mein error aaya.");
    }
  };

  // Food Order status handler: Paid hote hi row remove hogi
  const handleOrderStatusChange = async (orderId, nextStatus) => {
    setNotice("");
    try {
      const res = await fetch(`${API_BASE}/update_order_status.php`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: orderId, status: nextStatus }),
      });
      const data = await res.json();
      setNotice(data.message || `Order #${orderId} status: ${nextStatus}`);

      if (nextStatus === "Paid") {
        // Paid order ko table se turant remove karein
        setOrders((prev) => prev.filter((o) => o.id !== orderId));
      } else {
        loadDashboardData();
      }
    } catch {
      setNotice("Order status update karne mein error aaya.");
    }
  };

  // Menu stock availability handler
  const handleAvailabilityChange = async (itemId, nextAvail) => {
    try {
      await fetch(`${API_BASE}/menu_stock.php`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: itemId, is_available: Number(nextAvail) }),
      });
      loadDashboardData();
    } catch (err) {
      console.error("Stock update error:", err);
    }
  };

  return (
    <div style={{ background: "#fcf9f2", minHeight: "100vh", padding: "28px 20px", color: "#2c1e16", fontFamily: "sans-serif" }}>
      <div style={{ maxWidth: 1220, margin: "0 auto", display: "flex", flexDirection: "column", gap: 22 }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 28 }}>Elite Escape — Admin Dashboard</h1>
            <p style={{ margin: "4px 0 0", color: "#6e5b4b" }}>Logged in as admin</p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button
              type="button"
              onClick={loadDashboardData}
              style={{ padding: "8px 16px", borderRadius: 8, border: "1px solid #b8893f", background: "#fff", color: "#2c1e16", cursor: "pointer", fontWeight: 600 }}
            >
              Refresh
            </button>
            {onLogout && (
              <button
                type="button"
                onClick={onLogout}
                style={{ padding: "8px 16px", borderRadius: 8, border: "none", background: "#2c1e16", color: "#fcf9f2", cursor: "pointer", fontWeight: 600 }}
              >
                Logout
              </button>
            )}
          </div>
        </div>

        {notice && (
          <div style={{ padding: "10px 14px", borderRadius: 8, background: "#f5ebd9", border: "1px solid #d4b47c" }}>
            {notice}
          </div>
        )}

        {/* Top Summary Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
          <div style={{ background: "#fff", border: "1px solid #e6dac3", borderRadius: 12, padding: 18 }}>
            <div style={{ fontSize: 13, color: "#6e5b4b" }}>Available Rooms</div>
            <div style={{ fontSize: 28, fontWeight: 700, marginTop: 6 }}>
              {roomsCount.available} / {roomsCount.total}
            </div>
          </div>

          <div style={{ background: "#fff", border: "1px solid #e6dac3", borderRadius: 12, padding: 18 }}>
            <div style={{ fontSize: 13, color: "#6e5b4b" }}>Active Food Orders</div>
            <div style={{ fontSize: 28, fontWeight: 700, marginTop: 6 }}>{orders.length}</div>
          </div>

          <div style={{ background: "#fff", border: "1px solid #e6dac3", borderRadius: 12, padding: 18 }}>
            <div style={{ fontSize: 13, color: "#6e5b4b" }}>Room Revenue</div>
            <div style={{ fontSize: 28, fontWeight: 700, marginTop: 6 }}>
              ₹{Number(revenue.roomRevenue).toLocaleString("en-IN")}
            </div>
          </div>

          <div style={{ background: "#fff", border: "1px solid #e6dac3", borderRadius: 12, padding: 18 }}>
            <div style={{ fontSize: 13, color: "#6e5b4b" }}>Total Revenue</div>
            <div style={{ fontSize: 28, fontWeight: 700, marginTop: 6 }}>
              ₹{Number(revenue.totalRevenue).toLocaleString("en-IN")}
            </div>
          </div>
        </div>

        {/* Website Room Bookings */}
        <div style={{ background: "#fff", border: "1px solid #e6dac3", borderRadius: 12, padding: 20, overflowX: "auto" }}>
          <h3 style={{ margin: "0 0 14px" }}>Website Room Bookings</h3>
          {loading ? (
            <p>Loading bookings...</p>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14, textAlign: "left" }}>
              <thead>
                <tr style={{ background: "#f5ebd9" }}>
                  <th style={{ padding: 10 }}>ID</th>
                  <th style={{ padding: 10 }}>Room / Suite</th>
                  <th style={{ padding: 10 }}>Guest</th>
                  <th style={{ padding: 10 }}>Phone</th>
                  <th style={{ padding: 10 }}>Check-In</th>
                  <th style={{ padding: 10 }}>Check-Out</th>
                  <th style={{ padding: 10 }}>Nights &amp; Bill</th>
                  <th style={{ padding: 10 }}>Status</th>
                  <th style={{ padding: 10 }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {bookings.length === 0 ? (
                  <tr>
                    <td colSpan="9" style={{ padding: 14, color: "#6e5b4b" }}>
                      No active room bookings.
                    </td>
                  </tr>
                ) : (
                  bookings.map((b) => (
                    <tr key={b.id} style={{ borderBottom: "1px solid #eee" }}>
                      <td style={{ padding: 10 }}>#{b.id}</td>
                      <td style={{ padding: 10, fontWeight: 600 }}>
                        {b.room_type} {b.room_no ? `#${b.room_no}` : ""}
                      </td>
                      <td style={{ padding: 10 }}>
                        {b.guest_name} {b.email ? `(${b.email})` : ""}
                      </td>
                      <td style={{ padding: 10 }}>{b.phone || "-"}</td>
                      <td style={{ padding: 10 }}>{b.check_in}</td>
                      <td style={{ padding: 10 }}>{b.check_out || "-"}</td>
                      <td style={{ padding: 10 }}>
                        {b.nights ? `${b.nights}N — ` : ""}₹{Number(b.room_total || b.total_amount || 0).toFixed(2)}
                      </td>
                      <td style={{ padding: 10 }}>{b.booking_status || "Booked"}</td>
                      <td style={{ padding: 10 }}>
                        <button
                          type="button"
                          onClick={() => handleCheckout(b)}
                          style={{
                            padding: "6px 12px",
                            borderRadius: 6,
                            border: "none",
                            background: "#2c1e16",
                            color: "#fcf9f2",
                            cursor: "pointer",
                            fontWeight: 600,
                          }}
                        >
                          Check-Out
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>

        {/* Website Food Orders */}
        <div style={{ background: "#fff", border: "1px solid #e6dac3", borderRadius: 12, padding: 20, overflowX: "auto" }}>
          <h3 style={{ margin: "0 0 14px" }}>Website Food Orders</h3>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14, textAlign: "left" }}>
            <thead>
              <tr style={{ background: "#f5ebd9" }}>
                <th style={{ padding: 10 }}>ID</th>
                <th style={{ padding: 10 }}>Target</th>
                <th style={{ padding: 10 }}>Items</th>
                <th style={{ padding: 10 }}>Bill</th>
                <th style={{ padding: 10 }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ padding: 14, color: "#6e5b4b" }}>
                    No active food orders.
                  </td>
                </tr>
              ) : (
                orders.map((order) => {
                  const statusVal = order.status || order.order_status || "Pending";
                  return (
                    <tr key={order.id} style={{ borderBottom: "1px solid #eee" }}>
                      <td style={{ padding: 10 }}>#{order.id}</td>
                      <td style={{ padding: 10, fontWeight: 600 }}>
                        {order.target || order.order_target}
                      </td>
                      <td style={{ padding: 10 }}>{order.items || order.items_summary}</td>
                      <td style={{ padding: 10 }}>
                        ₹{Number(order.bill ?? order.total_bill ?? 0).toFixed(2)}
                      </td>
                      <td style={{ padding: 10 }}>
                        <select
                          value={statusVal}
                          onChange={(e) => handleOrderStatusChange(order.id, e.target.value)}
                          style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid #ccc", background: "#fff" }}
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
        <div style={{ background: "#fff", border: "1px solid #e6dac3", borderRadius: 12, padding: 20, overflowX: "auto" }}>
          <h3 style={{ margin: "0 0 14px" }}>Menu Stock Control</h3>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14, textAlign: "left" }}>
            <thead>
              <tr style={{ background: "#f5ebd9" }}>
                <th style={{ padding: 10 }}>Dish</th>
                <th style={{ padding: 10 }}>Price</th>
                <th style={{ padding: 10 }}>Availability</th>
              </tr>
            </thead>
            <tbody>
              {menuItems.map((item) => (
                <tr key={item.id} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: 10 }}>{item.item_name}</td>
                  <td style={{ padding: 10 }}>₹{Number(item.price).toFixed(2)}</td>
                  <td style={{ padding: 10 }}>
                    <select
                      value={Number(item.is_available)}
                      onChange={(e) => handleAvailabilityChange(item.id, e.target.value)}
                      style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid #ccc", background: "#fff" }}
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
    </div>
  );
}