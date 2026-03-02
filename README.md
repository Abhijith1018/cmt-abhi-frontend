# Trading Dashboard - Lab 4: Real-Time Frontend Integration

A production-quality React frontend for the Capital Markets Trading System that displays real-time order flow via WebSocket connection.

## 🚀 Features

- **Real-time WebSocket Connection** to backend on port 8080
- **Live Order Grid** displaying all incoming orders
- **Statistics Dashboard** showing total, buy, and sell order counts
- **Connection Status Indicator** with auto-reconnect functionality
- **Modern Dark Theme** with purple gradient styling
- **Smooth Animations** for new order rows
- **Responsive Design** for different screen sizes
- **Last 100 Orders** kept in memory for performance

## 📋 Prerequisites

- Node.js 14+ and npm
- Backend Java FIX client running on port 8080
- MiniFIX simulator for sending orders

## 🔧 Installation

1. Navigate to the trading-ui directory:
```bash
cd "C:\HFT\lab 2 quickfix\trading-ui"
```

2. Install dependencies:
```bash
npm install
```

## ▶️ Running the Application

1. **Start the Backend First:**
   - Make sure your Java FIX client is running
   - WebSocket server should be listening on port 8080

2. **Start the React Frontend:**
```bash
npm start
```

3. The application will open automatically at `http://localhost:3000`

4. **Send Orders from MiniFIX:**
   - Open MiniFIX simulator
   - Connect to your FIX engine
   - Send New Order Single (35=D) messages
   - Watch orders appear in real-time on the dashboard!

## 📦 Project Structure

```
trading-ui/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/
│   │   ├── OrderGrid.jsx       # Main order display component
│   │   └── OrderGrid.css       # Styling for order grid
│   ├── hooks/
│   │   └── useWebSocket.js     # Custom WebSocket hook
│   ├── App.js                  # Root component
│   ├── index.js                # React entry point
│   └── index.css               # Global styles
├── package.json                # Project dependencies
└── README.md                   # This file
```

## 🎨 UI Features

### Dashboard Elements:
- **Connection Status**: Green pulsing dot when connected, red when disconnected
- **Statistics Cards**: Real-time counts for total, buy, and sell orders
- **Order Table**: Displays Order ID, Client ID, Symbol, Side, Quantity, Price, Status, and Time
- **Clear Orders Button**: Removes all orders from the display
- **Color Coding**: 
  - BUY orders in green (#00ff00)
  - SELL orders in red (#ff4444)
  - Prices in gold (#ffd700)

### Technical Details:
- WebSocket auto-reconnects every 5 seconds if disconnected
- Only last 100 orders kept for performance
- Smooth fade-in animation for new orders
- Sticky table header for easy scrolling
- Custom purple-themed scrollbar

## 🔌 WebSocket Message Format

The frontend expects messages in the following format:

```json
{
  "type": "ORDER",
  "data": {
    "orderId": "ORD_1234567890",
    "clOrdID": "CLIENT123",
    "symbol": "AAPL",
    "side": "1",
    "price": 150.25,
    "quantity": 100,
    "status": "NEW",
    "timestamp": 1234567890000
  }
}
```

## 🛠️ Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## 📝 Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Runs the test suite
- `npm run eject` - Ejects from Create React App (one-way operation)

## 🔍 Troubleshooting

### WebSocket Connection Issues:
1. Ensure backend is running on port 8080
2. Check browser console for connection errors
3. Verify no firewall is blocking WebSocket connections
4. Look for "WebSocket Server started on port 8080" in backend logs

### No Orders Appearing:
1. Confirm MiniFIX is connected to backend
2. Send a New Order Single message from MiniFIX
3. Check backend logs for "Order broadcast to UI" message
4. Verify browser console shows "Received message:" logs

## 🎓 Learning Objectives

This lab demonstrates:
- Real-time WebSocket communication
- React hooks (useState, useEffect, useRef)
- Custom hook creation
- Component composition
- CSS animations and styling
- Error handling and reconnection logic
- Production-quality UI/UX design

## 📄 License

Educational project for HFT Lab 4 - Capital Markets Trading System

## 👨‍💻 Author

Created for Lab 4: Real-Time Frontend Integration

