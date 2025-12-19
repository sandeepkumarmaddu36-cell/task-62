// components/OrderList.js
import React, { useState, useEffect } from 'react';

const OrderList = () => {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  // Mock data - in a real app, this would come from an API
  useEffect(() => {
    const mockOrders = [
      {
        id: 'ORD-123456',
        date: '2024-01-15T10:30:00Z',
        items: [
          { name: 'Chocolate Chip Delight', quantity: 2, price: 4.49 },
          { name: 'Classic Butter Cookie', quantity: 1, price: 3.99 }
        ],
        status: 'delivered',
        total: 13.47,
        deliveryDate: '2024-01-18T14:00:00Z'
      },
      {
        id: 'ORD-123457',
        date: '2024-01-10T14:20:00Z',
        items: [
          { name: 'Gluten-Free Almond', quantity: 1, price: 5.49 },
          { name: 'Oatmeal Raisin Cookie', quantity: 3, price: 3.89 }
        ],
        status: 'shipped',
        total: 17.16,
        deliveryDate: '2024-01-13T16:00:00Z'
      },
      {
        id: 'ORD-123458',
        date: '2024-01-05T09:15:00Z',
        items: [
          { name: 'Double Chocolate Biscuit', quantity: 2, price: 4.99 },
          { name: 'Savory Cheese Cracker', quantity: 1, price: 3.79 }
        ],
        status: 'processing',
        total: 13.77,
        deliveryDate: '2024-01-08T11:00:00Z'
      }
    ];

    setTimeout(() => {
      setOrders(mockOrders);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(order => order.status === filter);

  const getStatusColor = (status) => {
    switch(status) {
      case 'processing': return '#ff9500';
      case 'shipped': return '#007aff';
      case 'delivered': return '#34c759';
      case 'cancelled': return '#ff3b30';
      default: return '#8e8e93';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="order-list loading">
        <div className="loading-spinner"></div>
        <p>Loading your orders...</p>
      </div>
    );
  }

  return (
    <div className="order-list">
      <div className="orders-header">
        <h2>My Orders</h2>
        <div className="orders-filter">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Orders
          </button>
          <button 
            className={`filter-btn ${filter === 'processing' ? 'active' : ''}`}
            onClick={() => setFilter('processing')}
          >
            Processing
          </button>
          <button 
            className={`filter-btn ${filter === 'shipped' ? 'active' : ''}`}
            onClick={() => setFilter('shipped')}
          >
            Shipped
          </button>
          <button 
            className={`filter-btn ${filter === 'delivered' ? 'active' : ''}`}
            onClick={() => setFilter('delivered')}
          >
            Delivered
          </button>
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="no-orders">
          <div className="no-orders-icon">📦</div>
          <h3>No orders found</h3>
          <p>You haven't placed any orders yet.</p>
        </div>
      ) : (
        <div className="orders-container">
          {filteredOrders.map(order => (
            <div key={order.id} className="order-card">
              <div className="order-card-header">
                <div className="order-header-left">
                  <h3>Order #{order.id}</h3>
                  <span className="order-date">Placed on {formatDateTime(order.date)}</span>
                </div>
                <div className="order-header-right">
                  <span 
                    className="order-status"
                    style={{ backgroundColor: getStatusColor(order.status) }}
                  >
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                  <span className="order-total">${order.total.toFixed(2)}</span>
                </div>
              </div>

              <div className="order-items-preview">
                {order.items.slice(0, 2).map((item, index) => (
                  <div key={index} className="order-item-preview">
                    <span>{item.name} x{item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                {order.items.length > 2 && (
                  <div className="more-items">
                    +{order.items.length - 2} more items
                  </div>
                )}
              </div>

              <div className="order-card-footer">
                <div className="delivery-info">
                  <span className="delivery-label">Expected Delivery:</span>
                  <span className="delivery-date">{formatDate(order.deliveryDate)}</span>
                </div>
                <div className="order-actions">
                  <button className="order-action-btn view-btn">
                    View Details
                  </button>
                  <button className="order-action-btn track-btn">
                    Track Order
                  </button>
                  {order.status === 'delivered' && (
                    <button className="order-action-btn reorder-btn">
                      Reorder
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="orders-help">
        <h4>Need Help With Your Order?</h4>
        <div className="help-options">
          <button className="help-btn">
            📞 Contact Support
          </button>
          <button className="help-btn">
            📧 Email Support
          </button>
          <button className="help-btn">
            ❓ FAQ
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderList;