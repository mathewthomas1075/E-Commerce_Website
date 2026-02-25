# Luna Tech E-Commerce - Full Stack Setup Guide

## 🚀 Quick Start

Your Luna Tech app now has a **complete backend** with MongoDB integration!

### Prerequisites
1. **Node.js** (v16+)
2. **MongoDB** (Local or Cloud)
3. **Git** (optional)

---

## 📁 Project Structure

```
luna-app/
├── my-app/              # React Frontend (Vite)
│   ├── src/
│   ├── package.json
│   └── .env.local       # API Configuration
│
└── server/              # Node.js/Express Backend
    ├── models/          # MongoDB Schemas
    ├── routes/          # API Endpoints
    ├── controllers/     # Business Logic
    ├── middleware/      # Auth & Security
    ├── config/          # Database Config
    ├── package.json
    ├── .env             # Server Configuration
    └── server.js        # Main Server File
```

---

## 🔧 Setup Instructions

### 1️⃣ **Backend Setup**

#### Option A: Local MongoDB
```bash
# Start MongoDB server (Windows)
mongod

# Install backend dependencies
cd server
npm install

# Start backend server
npm run dev
# Server runs on http://localhost:5000
```

#### Option B: MongoDB Atlas (Cloud - Recommended)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a cluster
4. Get your connection string
5. Update `server/.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/luna-tech?retryWrites=true&w=majority
```

### 2️⃣ **Frontend Setup**

The frontend is already configured to use the backend API!

```bash
cd my-app
npm install  # (if needed)
npm run dev
# Frontend runs on http://localhost:5174
```

### 3️⃣ **Environment Variables**

#### Backend (`server/.env`)
```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
NODE_ENV=development
JWT_SECRET=your_secret_key_here
```

#### Frontend (`my-app/.env.local`)
```
VITE_API_URL=http://localhost:5000/api
```

---

## 📡 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/category/:category` - Get products by category
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Users
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile (Protected)

### Orders
- `POST /api/orders` - Create order (Protected)
- `GET /api/orders` - Get user orders (Protected)
- `GET /api/orders/:id` - Get order by ID (Protected)
- `PUT /api/orders/:id/status` - Update order status (Admin)

---

## 🔐 Authentication

The API uses **JWT (JSON Web Tokens)** for authentication:

1. User registers/logs in via `/api/users/login`
2. Server returns a token
3. Token is stored in `localStorage` as `authToken`
4. Axios automatically adds token to API headers
5. Protected routes verify the token via middleware

### Example Login Flow
```javascript
import { userAPI } from './lib/api';

const response = await userAPI.login({
  email: 'user@example.com',
  password: 'password123'
});

// Save token
localStorage.setItem('authToken', response.data.token);
```

---

## 🗄️ MongoDB Collections

### Products Collection
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  price: Number,
  category: String,
  image: String,
  stock: Number,
  rating: Number,
  reviews: Number,
  features: [String],
  discount: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Users Collection
```javascript
{
  _id: ObjectId,
  email: String (unique),
  password: String (hashed),
  name: String,
  role: String ('user' | 'admin'),
  cart: [{productId, quantity}],
  orders: [ObjectId],
  createdAt: Date,
  updatedAt: Date
}
```

### Orders Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  items: [{productId, name, price, quantity, image}],
  totalAmount: Number,
  status: String ('pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'),
  shippingAddress: {street, city, state, zip, country},
  paymentMethod: String,
  paymentStatus: String ('pending' | 'completed' | 'failed'),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🧪 Testing API Endpoints

### Using cURL
```bash
# Get all products
curl http://localhost:5000/api/products

# Register user
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"123456","name":"Test User"}'

# Login
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"123456"}'
```

### Using Postman
1. Import the API endpoints
2. Set base URL to `http://localhost:5000/api`
3. For protected routes, add Bearer token in Authorization header

---

## 🚨 Important Notes

1. **MongoDB Connection**: If using MongoDB Atlas, make sure:
   - Network access is allowed (0.0.0.0/0 for development)
   - Database user has proper permissions
   - Connection string is correct

2. **CORS**: Backend allows all origins (change in production!)
   ```javascript
   // server.js
   app.use(cors()); // ⚠️ Change this for production
   ```

3. **JWT Secret**: Change this in production!
   ```
   JWT_SECRET=very_secure_random_string_here
   ```

4. **Password Hashing**: Passwords are automatically hashed with bcryptjs

---

## 📊 Frontend API Usage

All components automatically fetch from MongoDB via the API:

```javascript
import { productAPI } from '@/lib/api';

// In your component
const [products, setProducts] = useState([]);

useEffect(() => {
  productAPI.getAll()
    .then(res => setProducts(res.data))
    .catch(err => console.error(err));
}, []);
```

---

## 🔗 Running Both Servers

**Terminal 1 - Frontend:**
```bash
cd my-app
npm run dev
# http://localhost:5174
```

**Terminal 2 - Backend:**
```bash
cd server
npm run dev
# http://localhost:5000
```

---

## 🐛 Troubleshooting

### MongoDB Connection Error
- Check MongoDB is running
- Verify connection string in `.env`
- Check network access (if using Atlas)

### CORS Error
- Backend CORS is already configured
- Check API URL in `.env.local`

### Authentication Error
- Token might be expired (7 days)
- Clear localStorage and re-login

### Port Already in Use
```bash
# Kill process on port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Kill process on port 5174 (Windows)
netstat -ano | findstr :5174
taskkill /PID <PID> /F
```

---

## 📚 Next Steps

1. **Populate Database**: Migrate mock data to MongoDB
2. **Add Real Payments**: Integrate Stripe/PayPal
3. **Deploy**: Use Render, Railway, or Heroku for backend
4. **Frontend Deploy**: Use Vercel or Netlify
5. **Add Socket.io**: For real-time notifications

---

## 💡 Tips

- Use MongoDB Compass for visual database management
- Keep sensitive data in `.env` files
- Test API endpoints with Postman before integrating
- Monitor server logs for issues

---

**Happy Coding! 🚀**
