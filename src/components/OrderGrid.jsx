import React, { useState, useEffect } from 'react';
import useWebSocket from '../hooks/useWebSocket';
import './OrderGrid.css';

const OrderGrid = () => {
  const { messages, isConnected } = useWebSocket('ws://localhost:8080');
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // Keep only the last 100 orders
    if (messages.length > 100) {
      setOrders(messages.slice(-100));
    } else {
      setOrders(messages);
    }
  }, [messages]);

  const handleClearOrders = () => {
    setOrders([]);
  };

  const formatSide = (side) => {
    return side === '1' ? 'BUY' : side === '2' ? 'SELL' : side;
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const getSideClass = (side) => {
    return side === '1' ? 'side-buy' : side === '2' ? 'side-sell' : '';
  };

  // Calculate statistics
  const totalOrders = orders.length;
  const buyOrders = orders.filter((order) => order.side === '1').length;
  const sellOrders = orders.filter((order) => order.side === '2').length;

  return (
    <div className="order-grid-container">
      <div className="header">
        <div className="title-section">
          <h1>📊 Real-Time Trading Dashboard</h1>
          <div className={`connection-status ${isConnected ? 'connected' : 'disconnected'}`}>
            <span className="status-dot"></span>
            <span>{isConnected ? 'Connected' : 'Disconnected'}</span>
          </div>
        </div>

        <div className="stats-section">
          <div className="stat-card">
            <div className="stat-label">Total Orders</div>
            <div className="stat-value">{totalOrders}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Buy Orders</div>
            <div className="stat-value stat-buy">{buyOrders}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Sell Orders</div>
            <div className="stat-value stat-sell">{sellOrders}</div>
          </div>
          <button className="clear-btn" onClick={handleClearOrders}>
            Clear Orders
          </button>
        </div>
      </div>

      <div className="table-container">
        <table className="order-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Client ID</th>
              <th>Symbol</th>
              <th>Side</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Status</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan="8" className="no-orders">
                  {isConnected
                    ? 'Waiting for orders... Send orders from MiniFIX simulator'
                    : 'Connecting to backend...'}
                </td>
              </tr>
            ) : (
              orders
                .slice()
                .reverse()
                .map((order, index) => (
                  <tr key={`${order.orderId}-${index}`} className="order-row fade-in">
                    <td>{order.orderId}</td>
                    <td>{order.clOrdID}</td>
                    <td className="symbol-cell">{order.symbol}</td>
                    <td className={getSideClass(order.side)}>{formatSide(order.side)}</td>
                    <td>{order.quantity.toFixed(0)}</td>
                    <td className="price-cell">${order.price.toFixed(2)}</td>
                    <td>
                      <span className="status-badge">{order.status}</span>
                    </td>
                    <td>{formatTimestamp(order.timestamp)}</td>
                  </tr>
                ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderGrid;

