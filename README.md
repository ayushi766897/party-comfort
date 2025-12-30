# Party Comfort - Event Planner Website

A complete MERN stack website for Party Comfort, an event planning equipment rental and labor service provider in New Delhi.

## 🎯 Features

- **Product Catalog**: Browse heaters, coolers, tents, chairs, tables, and more
- **Labor Services**: View and book experienced workers for event setup
- **Contact Form**: Easy inquiry and booking system with tracking
- **Analytics Dashboard**: Track website visits, contact submissions, and popular products
- **WhatsApp Integration**: Direct chat via floating WhatsApp button
- **Click-to-Call**: Phone numbers clickable throughout the site
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Modern UI**: Professional blue and gold theme with smooth animations
- **Real-time Tracking**: Monitor all user interactions and messages

## 🏢 Business Information

**Party Comfort**  
Event Planner - Equipment Rental & Labor Services

📍 **Address:**  
Shop No 87, Near SBI ATM  
Bhoop Singh Colony, Rajpur  
Chhatarpur, New Delhi  
Delhi - 110068

## 🛠️ Technology Stack

### Frontend
- React 18
- Vite
- React Router DOM
- Axios
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- CORS
- dotenv

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Step 1: Install Dependencies

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Step 2: Configure Environment

Create a `.env` file in the `backend` folder (already created):

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/partcomfort
NODE_ENV=development
```

**Note:** If using MongoDB Atlas, replace the MONGODB_URI with your Atlas connection string.

### Step 3: Start MongoDB

If using local MongoDB:
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

### Step 4: Seed Sample Data (Optional)

```bash
cd backend
node seedData.js
```

### Step 5: Run the Application

#### Option 1: Run Both Servers Simultaneously
```bash
# From root directory
npm run dev
```

#### Option 2: Run Servers Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

## 🌐 Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000

## 📱 Pages

1. **Home** - Welcome page with service overview
2. **Products** - Complete product catalog with filters
3. **Workers** - Labor services and worker profiles
4. **About** - Company information and owner details (Bhagwan Das)
5. **Contact** - Inquiry and booking form with WhatsApp integration
6. **Dashboard** - Analytics tracking (Access: /dashboard)

## 🔌 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products?category=heater` - Filter by category
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Workers
- `GET /api/workers` - Get all workers
- `GET /api/workers?specialization=setup` - Filter by specialization
- `GET /api/workers/:id` - Get single worker
- `POST /api/workers` - Create worker
- `PUT /api/workers/:id` - Update worker
- `DELETE /api/workers/:id` - Delete worker

### Contact
- `GET /api/contact` - Get all contact requests
- `POST /api/contact` - Submit contact form
- `PUT /api/contact/:id` - Update contact status

### Analytics (NEW)
- `POST /api/analytics/track` - Track user events
- `GET /api/analytics/summary` - Get analytics summary
- `GET /api/analytics/detailed` - Get detailed analytics

## 🎨 Customization

### Adding Products
Use the API or add directly to MongoDB:

```javascript
{
  name: "Industrial Heater",
  category: "heater",
  description: "Large capacity heater for outdoor events",
  pricePerDay: 1500,
  quantity: 10,
  specifications: {
    size: "Large",
    color: "Black",
    power: "5000W"
  }
}
```

### Adding Workers
```javascript
{
  name: "Rajesh Kumar",
  phone: "+91 98XXX XXXXX",
  specialization: "setup",
  experience: 5,
  dailyRate: 800,
  available: true
}
```

## 📂 Project Structure

```
PART COMFORT/
├── backend/
│   ├── models/
│   │   ├── Product.js
│   │   ├── Worker.js
│   │   └── Contact.js
│   ├── routes/
│   │   ├── productRoutes.js
│   │   ├── workerRoutes.js
│   │   └── contactRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── Workers.jsx
│   │   │   ├── About.jsx
│   │   │   └── Contact.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── package.json
```

## 🚀 Deployment

### Frontend (Vercel/Netlify)
1. Build the frontend: `cd frontend && npm run build`
2. Deploy the `dist` folder

### Backend (Heroku/Railway/Render)
1. Set environment variables
2. Deploy the backend folder

## 🔧 Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB is running
- Check MONGODB_URI in .env file
- Verify network connection for Atlas

**Port Already in Use:**
- Change PORT in backend/.env
- Update proxy in frontend/vite.config.js

**CORS Issues:**
- Verify backend CORS configuration
- Check API URL in frontend

## 📝 License

This project is created for Party Comfort business.

## 👨‍💻 Support

For support and inquiries, visit our shop or contact us through the website.

---

**Party Comfort** - Making Your Events Memorable! 🎉
