# 📚 Backend Flow Samajhte Hain (Simple Hindi Mein)

## 🎯 Overall Flow (Kaise Kaam Karta Hai)

Socho aap ek jewelry shop chalate ho. Backend ek manager ki tarah hai jo:

1. **Customers (frontend) se orders leta hai**
2. **Database (godown) mein data store karta hai**
3. **Security check karta hai** (kaun authorized hai)
4. **Prices update karta hai** (sone ka rate daily change hota hai)

---

## 📁 Backend Folder Structure

```
backend/
├── server.js          ← Main file (Yahan se sab start hota hai)
├── config/            ← Settings (Database connection)
├── models/            ← Data ka structure (Product, User, Cart kaise dikhega)
├── routes/            ← Different kaam ke liye alag routes
├── middleware/        ← Security guard (Token check karta hai)
└── services/          ← Special services (Price update)
```

---

## 🚀 Step-by-Step Flow

### 1️⃣ Server Start Hota Hai (server.js)

Jab aap `npm start` karte ho:

1. Server port 5000 pe start hota hai
2. MongoDB database se connect hota hai
3. Saare routes ready ho jate hain
4. Price update service start hoti hai (daily)

**Simple Example:**
- Jaise ek shop subah 9 baje khulti hai
- Manager aake sab kuch ready karta hai
- Counter, cash register, inventory check karta hai

---

### 2️⃣ User Request Bhejta Hai

Jab user frontend se kuch karta hai (jaise product dekhna chahta hai):

```
User clicks "Show Products"
    ↓
Frontend sends: GET http://localhost:5000/api/products
    ↓
Server receives request
    ↓
Routes decide: "Yeh products route pe jayega"
    ↓
Products route handler kaam karta hai
    ↓
Database se products fetch karta hai
    ↓
Response bhejta hai frontend ko
```

---

## 📄 File-by-File Explanation

### 1️⃣ server.js - Main Boss File

Yeh file sabse important hai. Yahan se sab start hota hai.

---

#### 📦 Dependencies (Import Statements)

```javascript
const express = require('express');
```
- **Express** ek Node.js framework hai
- Isse hum server aur API banate hain

```javascript
const cors = require('cors');
```
- **CORS** ka matlab: Frontend (React/website) ko backend (API) se baat karne ki permission dena

```javascript
const dotenv = require('dotenv');
```
- **dotenv** `.env` file ke secrets (DB URL, API keys) ko load karta hai
- Example: `process.env.DB_URL`

```javascript
const connectDB = require('./config/database');
```
- Ye apna khud ka file hai
- **Iska kaam:** Database se connect karna (mostly MongoDB)

```javascript
const { updateLivePrices } = require('./services/priceService');
```
- Ye function live prices update karne ke liye hoga
- Usually cron ke saath use hota hai

---

#### ⚙️ Express App Setup

```javascript
const app = express();
```
- Ye main server app hai
- Sab routes & middleware isi pe chalte hain

---

#### 🔧 Middleware Configuration

```javascript
app.use(cors());
```
- Sirf allowed frontend ko API access mile
- `credentials: true` → cookies/auth ke liye

🔄 Complete Flow (Step-by-Step)
1. User clicks "Show Products" button
   ↓
2. Frontend (React) sends request:
   fetch('http://localhost:5000/api/products')
   ↓
3. Browser checks: "Ye cross-origin request hai!"
   ↓
4. Browser backend se puchta hai:
   "Kya localhost:3000 ko allow karna hai?"
   ↓
5. Backend CORS middleware response mein headers add karta hai:
   Access-Control-Allow-Origin: http://localhost:3000
   Access-Control-Allow-Credentials: true
   ↓
6. Browser dekh ke khush ho jata hai:
   "Haan, ye allowed hai! ✅"
   ↓
7. Request successfully backend tak pahunchti hai
   ↓
8. Backend products data bhejta hai
   ↓
9. Frontend data receive karta hai aur display karta hai

```javascript
app.use(express.json());
```
- API me jo JSON data aata hai usko read karta hai
- Example: `{ name: "Rahul" }`

```javascript
app.use(express.urlencoded({ extended: true }));
```
- HTML form se jo data aata hai usko samajhne ke liye

---

#### 🗄️ Database Connection

```javascript
connectDB();
```
- MongoDB database se connect karta hai

---

#### 🛣️ Routes Definition

```javascript
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
```

**Kaise kaam karta hai:**
- Jab koi request aaye `/api/auth/...` toh wo `routes/auth.js` file me jaayegi
- Usually auth routes me hota hai:
  - login
  - signup
  - logout

**Example:**
```
GET /api/products
    ↓
Express jaayega → routes/products.js
```

---

#### 🩺 Health Check Route

```javascript
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});
```

**Purpose:** Simple test route

**Check karne ke liye:**
```
http://localhost:5000/api/health
```

**Response:**
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

---

#### ❌ Error Handling Middleware

```javascript
app.use((err, req, res, next) => {
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
  });
});
```

- Ye **global error handler** hai
- Agar kahin bhi error aaye → yahin aayega
- User ko clean error message milta hai
- Scenario 1: next(error) call hone par error bhejna
- Scenario 2: Kisi middleware ya route me error aaya

```javascript
error: process.env.NODE_ENV === 'development' ? err.message : undefined
```
- **Development** me error dikhata hai
- **Production** me hide karta hai (security)

---

#### 🚫 404 Route (Not Found)

```javascript
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});
```

**Agar koi galat URL hit kare:**
```
Example: /api/abcxyz
```

**Response:**
```json
{
  "success": false",
  "message": "Route not found"
}
```

---

#### 🚀 Server Start

```javascript
const PORT = process.env.PORT || 5000;
```
- Port env se ya default 5000

```javascript
app.listen(PORT, async () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
```
- Server start hota hai
- Confirm server chal raha hai

---

#### 🔄 Startup pe Price Update

```javascript
await updateLivePrices();
```
- Server start hote hi prices update
- User ko fresh data mile

---

## 🧠 FULL FLOW (Easy Summary)

1. ✅ Server start hota hai
2. ✅ DB connect hota hai
3. ✅ Routes ready hote hain
4. ✅ Startup pe price update hota hai
5. ✅ Error & 404 safely handle hote hain

---

## 🎯 Key Points to Remember

- **server.js** = Entry point of backend
- **Routes** = Different URLs ke liye different handlers
- **Middleware** = Request aur response ke beech me kaam karta hai
- **Error Handling** = Sabhi errors ek jagah handle hote hain
- **Health Check** = Server running hai ya nahi check karne ke liye


### 2️⃣ config/database.js - Database Connection

Yeh file database se connect karta hai.

---

#### 🗄️ MongoDB Connection

```javascript
const mongoose = require('mongoose');
```
- MongoDB ke liye library
- `mongoose` ek ODM (Object Data Modeling) library hai

```javascript
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};
```
- `MONGODB_URI` env se aata hai
- `useNewUrlParser` aur `useUnifiedTopology` dekho
- Agar error aata hai toh server band ho jata hai

---

### 3️⃣ models/Product.js - Data Structure

Yeh file database mein kaise data store hoga woh batata hai.

---

#### 📦 Product Schema

```javascript
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  // ... other fields
});
```
yeh btata hai ki database mein kaise data store hoga

```javascript
productSchema.index({ name: 'text', description: 'text' });
productSchema.index({ category: 1, metal: 1, inStock: 1 });
```
- Text search ke liye index
- Fast filtering ke liye index

```javascript
// Update timestamp on save
productSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});
```
- Har baar jab data save hota hai toh timestamp update hota hai

Flow:
1. product.save() call
   ↓
2. pre('save') middleware trigger
   ↓
3. this.updatedAt = Date.now() execute
   ↓
4. next() call ← Yahan!
   ↓
5. Actual save operation
   ↓
6. Database mein save ho gaya

### 4️⃣ routes/products.js - API Endpoints

Yeh file backend ke API endpoints define karta hai.

---

#### 📦 Dependencies

```javascript
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { auth, isAdmin } = require('../middleware/auth');
```

Key Points:
1. Router Creation (Line 2): express.Router() se ek router instance banaya gaya hai
2. Dependencies: Product model aur auth middleware import kiye gaye hain
3. Routes Define: 5 main routes hain:
  GET / - Sab products list karne ke liye (filtering, sorting, pagination ke saath)
  GET /:id - Single product details
  POST / - Naya product create (Admin only)
  PUT /:id - Product update (Admin only)
  DELETE /:id - Product delete (Admin only)
  Export (Line 183): Router ko export kiya gaya hai

Final URLs:
GET /api/products/ → Sab products (filtering ke saath)
GET /api/products/:id → Single product
POST /api/products/ → Naya product (Admin)
PUT /api/products/:id → Update product (Admin)
DELETE /api/products/:id → Delete product (Admin)

Client Request → server.js → Middleware (CORS, JSON parser) 
                    ↓
            app.use('/api/products', router)
                    ↓
            routes/products.js → Specific Route Handler
                    ↓
            Product Model (MongoDB)
                    ↓
            Response back to Client

```javascript
router.get('/', async (req, res) => {
  try {
    // Code to fetch products
  } catch (error) {
    // Error handling
  }
});
```
- `/api/products` URL pe request aayi toh yahan aayega
- `async` ka use hai because database mein jaana padega

👉 Ye GET API hai
👉 Database (MongoDB) se products list nikalti hai

```javascript
const {
      category,
      metal,
      minPrice,
      maxPrice,
      karat,
      inStock,
      sortBy,
      page = 1,
      limit = 12,
    } = req.query;
```
- Query parameters se filter, sort, pagination ke liye data aata hai
- Example: `/api/products?category=ring&metal=gold`
- upar vale Example me catagory ring aur metal gold hai, jo respictive variable mein store ho jayega, baki variables undefined rahega

```javascript
const filter = {};
```
- MongoDB ki Query ko build karne ke liye filter object banaya gaya hai

```javascript
if (category) {
  filter.category = Array.isArray(category) ? { $in: category } : category;
}
```
Case 1: Single category
?category=ring


MongoDB query:

{ category: "ring" }

Case 2: Multiple categories
?category=ring&category=chain


MongoDB query:

{ category: { $in: ["ring", "chain"] } }


📌 $in = list me se koi bhi match kare

```javascript
if (minPrice || maxPrice) {
  filter.currentPrice = {};
  if (minPrice) filter.currentPrice.$gte = Number(minPrice);
  if (maxPrice) filter.currentPrice.$lte = Number(maxPrice);
}
```
Case 1: Min price
?minPrice=10000

MongoDB query:

{ currentPrice: { $gte: 10000 } } // display all products with price greater than or equal to 10000

Case 2: Max price
?maxPrice=20000

MongoDB query:

{ currentPrice: { $lte: 20000 } } // display all products with price less than or equal to 20000

```javascript
if (karat) {
  filter.karat = Array.isArray(karat) ? { $in: karat.map(Number) } : Number(karat);
}
```
Case 1: Single karat
?karat=18

MongoDB query:

{ karat: 18 }

Case 2: Multiple karat
?karat=18&karat=22

MongoDB query:

{ karat: { $in: [18, 22] } }

```javascript
const products = await Product.find(filter)
  .sort(sort)
  .limit(Number(limit))
  .skip((Number(page) - 1) * Number(limit));
```
- `Product.find(filter)` = Filtered products nikalne ke liye
- `.sort(sort)` = Sorting apply karne ke liye
- `.limit(Number(limit))` = Kitne products chahiye
- `.skip((Number(page) - 1) * Number(limit))` = Pagination ke liye skip karne ke products

🔹 What is Pagination?

Pagination means:

Large data ko chhote–chhote pages (parts) me tod kar dikhana

Instead of sending all data at once, we send:

Page 1 → first few records

Page 2 → next few records

Page 3 → next few records

🔹 Why do we use Pagination?
1️⃣ Performance improvement 🚀

Socho:

Database me 10,000 products hain

Agar ek hi request me sab bhej do ❌

Problems:

Server slow

Database heavy load

Response late

App laggy

👉 Pagination:

Sirf limited data fetch hota hai

Fast response

```javascript
router.post('/', auth, isAdmin, async (req, res, next) => {});
```
- `auth` = User logged in hai ya nahi
- `isAdmin` = User admin hai ya nahi
- `async` = Database mein jaana padega
- `next` = Agar koi error aaya toh agli file (middleware) jayega

Request → auth middleware → isAdmin middleware → Route Handler
          ↓ (if fails)      ↓ (if fails)
          401 Error         403 Error
        
```javascript
const product = new Product(req.body);
await product.save();
```
- `req.body` = Frontend se aaya data
- `new Product(req.body)` = MongoDB mein save karne ke liye
- `await product.save()` = Save operation
- Example req.body:
```json
{
  "name": "New Product",
  "description": "New Product Description",
  "category": "ring",
  "metal": "gold",
  "karat": 18,
  "weight": 5,
  "basePrice": 500,
  "images": ["url1", "url2"],
  "inStock": true,
  "stockQuantity": 10,
  "makingCharges": 10
}
```

```javascript
const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true } // Return new doc and validate
    );
```
- `findByIdAndUpdate` = MongoDB mein update karne ke liye
- `req.params.id` = URL se aaya product ID -> /api/products/<id>
- `req.body` = Frontend se aaya data -> data update karna hai
- `{ new: true, runValidators: true }` = Options
  - `new: true` = Updated document return karna, without this old data return hota hai
  - `runValidators: true` = Validators run karna (e.g., required fields), without this Invalid data bhi save ho sakta hai ❌

### 5️⃣ middleware/auth.js - Authentication

Yeh file authentication ka kaam karta hai.

---

#### 🗄️ JWT Authentication

```javascript
const jwt = require('jsonwebtoken');
```
- `jsonwebtoken` = JWT generate aur verify karne ke liye library

```javascript
const auth = async (req, res, next) => {
  try {
    // Code to verify token
  } catch (error) {
    // Error handling
  }
};
```

auth नाम का एक async middleware function बनाया गया है जो 3 parameters लेता है:
 req (request) - client से आने वाली request
 res (response) - client को भेजने वाला response
 next - अगले middleware/route handler को call करने के लिए


```javascript
const token = req.header('Authorization')?.replace('Bearer ', '');
```
- `req.header('Authorization')` = Request headers se `Authorization` header nikalta hai
- `?.` = Optional chaining (agar header nahi hai toh undefined return karta hai)
- `replace('Bearer ', '')` = Token mein `Bearer ` string hatana hai


### 6️⃣ models/User.js - User Data Structure

User ka data kaise store hoga database mein.

**Schema Fields:**
- `firebaseUid` - Firebase authentication ID (unique)
- `email` - User ka email (unique, lowercase)
- `name` - User ka naam
- `photoURL` - Profile picture URL
- `role` - 'customer' ya 'admin' (default: customer)
- `phone` - Phone number
- `addresses[]` - Array of addresses with fullName, phone, city, state, pincode, etc.

**Pre-save Hook:** Har save pe `updatedAt` timestamp update hota hai

---

### 7️⃣ models/Cart.js - Shopping Cart Structure

**Schema Fields:**
- `userId` - User reference (unique - ek user ka ek cart)
- `items[]` - Array of cart items
  - `product` - Product reference
  - `quantity` - Kitne items (min: 1)
  - `customization` - Metal, karat, weight, engraving details
  - `addedAt` - Kab add kiya

**Key Point:** `.populate('items.product')` se product ki puri details mil jaati hai

---

### 8️⃣ models/Order.js - Order Structure

**Schema Fields:**
- `userId` - User reference
- `items[]` - Ordered products with quantity, price, customization
- `totalAmount` - Total order amount
- `paymentStatus` - pending/completed/failed/refunded
- `paymentMethod` - stripe/razorpay/cod
- `paymentId` - Payment gateway transaction ID
- `shippingAddress` - Full delivery address
- `orderStatus` - processing/confirmed/shipped/delivered/cancelled
- `trackingNumber` - Courier tracking number

---

### 9️⃣ models/LivePrice.js - Live Metal Prices

**Schema Fields:**
- `gold` - Gold price per gram (INR)
- `silver` - Silver price per gram (INR)
- `diamond` - Diamond price per carat (INR)
- `platinum` - Platinum price per gram (INR)
- `lastUpdated` - Last update timestamp

**Purpose:** Real-time jewelry pricing based on market rates

---

### 🔟 routes/auth.js - Authentication Routes

**Routes:**

1. **POST /api/auth/firebase-auth** - Login/Register with Firebase
   - Firebase UID aur email required
   - Agar user nahi hai toh create karta hai
   - JWT token generate karta hai (7 days expiry)

2. **GET /api/auth/me** - Current user details (auth required)

3. **PUT /api/auth/profile** - Update profile (auth required)
   - Name, phone, addresses update kar sakte hain

---

### 1️⃣1️⃣ routes/cart.js - Cart Management Routes

**Routes:**

1. **GET /api/cart** - User ka cart fetch karo (auth required)
   - Total items aur total price calculate karta hai

2. **POST /api/cart/add** - Cart mein item add karo
   - Product stock check karta hai
   - Agar already hai toh quantity increase karta hai

3. **PUT /api/cart/update** - Quantity update karo
   - Quantity 0 ya negative ho toh item remove ho jaata hai

4. **DELETE /api/cart/remove/:productId** - Item remove karo

5. **DELETE /api/cart/clear** - Pura cart clear karo

---

### 1️⃣2️⃣ routes/orders.js - Order Management Routes

**Routes:**

1. **POST /api/orders** - Naya order create karo (auth required)
   - Items aur shipping address validate karta hai
   - Stock check karta hai
   - Total amount calculate karta hai
   - Order create hone ke baad cart clear ho jaata hai
   - Product stock quantity decrease ho jaati hai

2. **GET /api/orders/my-orders** - User ke saare orders (auth required)

3. **GET /api/orders/:id** - Single order details
   - User apna order ya admin kisi ka bhi dekh sakta hai

4. **PUT /api/orders/:id/status** - Order status update (admin only)
   - Status aur tracking number update kar sakte hain

5. **GET /api/orders** - All orders with pagination (admin only)

---

### 1️⃣3️⃣ routes/payment.js - Payment Gateway Routes

**Stripe Routes:**

1. **POST /api/payment/stripe/create-intent** - Payment intent create karo
   - Amount ko cents mein convert karta hai (x100)
   - Client secret return karta hai

2. **POST /api/payment/stripe/verify** - Payment verify karo
   - Payment status check karta hai

**Razorpay Routes:**

1. **POST /api/payment/razorpay/create-order** - Razorpay order create karo
   - Amount ko paise mein convert karta hai (x100)
   - Order ID aur key return karta hai

2. **POST /api/payment/razorpay/verify** - Payment verify karo
   - HMAC signature verify karta hai for security

---

### 1️⃣4️⃣ routes/prices.js - Price Calculation Routes

**Routes:**

1. **GET /api/prices/live** - Current live prices fetch karo
   - Gold, silver, diamond, platinum prices
   - Last updated timestamp

2. **POST /api/prices/calculate** - Custom jewelry price calculate karo
   - Metal, weight, karat, stone details chahiye
   - Price breakdown return karta hai:
     - Metal price
     - Stone price
     - Making charges

---

### 1️⃣5️⃣ routes/wishlist.js - Wishlist Routes

**Schema (inline defined):**
- `userId` - User reference (unique)
- `products[]` - Array of product IDs

**Routes:**

1. **GET /api/wishlist** - User ki wishlist fetch karo (auth required)

2. **POST /api/wishlist/add** - Product add karo
   - Duplicate check karta hai

3. **DELETE /api/wishlist/remove/:productId** - Product remove karo

---

### 1️⃣6️⃣ routes/admin.js - Admin Panel Routes

**Dashboard Stats:**

1. **GET /api/admin/stats** - Dashboard statistics (admin only)
   - Total products, orders, users
   - Pending/completed orders count
   - Total revenue (completed payments only)
   - Recent 10 orders
   - Low stock products (quantity < 5)

2. **POST /api/admin/update-prices** - Manually trigger price update

**User Management:**

3. **GET /api/admin/users** - All users with pagination

4. **PUT /api/admin/users/:id/role** - User role update (customer/admin)

**Product Management:**

5. **GET /api/admin/products** - All products with search & filter

6. **POST /api/admin/products** - Create new product

7. **PUT /api/admin/products/:id** - Update product

8. **DELETE /api/admin/products/:id** - Delete product

**Order Management:**

9. **GET /api/admin/orders** - All orders with status filter

10. **PUT /api/admin/orders/:id/status** - Update order status

**Analytics:**

11. **GET /api/admin/analytics/sales** - Sales analytics
    - Sales by day (date-wise breakdown)
    - Sales by category (category-wise breakdown)
    - Date range filter support

---

### 1️⃣7️⃣ services/priceService.js - Price Update Service

**Main Functions:**

1. **fetchLivePricesFromAPI()** - GoldAPI.io se live prices fetch karo
   - Gold, Silver, Platinum prices (INR per gram)
   - Agar API fail ho toh mock prices use karta hai

2. **getMockPrices()** - Development ke liye mock prices
   - Gold: ₹6500/gram
   - Silver: ₹85/gram
   - Platinum: ₹3200/gram
   - Diamond: ₹400000/carat

3. **updateLivePrices()** - Database mein prices update karo
   - API se prices fetch karta hai
   - LivePrice collection update karta hai
   - Saare products ki prices recalculate karta hai

4. **updateProductPrices(livePrices)** - All products ki prices update karo
   - Har product ke liye naya price calculate karta hai

5. **calculateProductPrice(product, livePrices)** - Single product price calculate karo
   - Metal price = live rate × weight × karat multiplier
   - Stone price = gem rate × stone weight
   - Making charges = percentage of base price
   - Final price = metal + stone + making charges + base price

**Gem Prices (INR per carat):**
- Diamond: ₹400,000
- Ruby: ₹50,000
- Emerald: ₹40,000
- Sapphire: ₹45,000

---

## 🎯 Complete Backend Summary

**Total Files:** 17 files

**Models (5):** Product, User, Cart, Order, LivePrice

**Routes (8):** auth, products, cart, orders, payment, prices, wishlist, admin

**Middleware (1):** auth (JWT verification + admin check)

**Services (1):** priceService (live price updates)

**Config (1):** database (MongoDB connection)

**Main (1):** server.js (entry point)

---

## 🔄 Typical Request Flow Examples

**Example 1: User adds product to cart**
```
Frontend → POST /api/cart/add
    ↓
auth middleware (verify JWT token)
    ↓
routes/cart.js → Add to cart handler
    ↓
Check product exists & in stock
    ↓
Find or create user's cart
    ↓
Add item or update quantity
    ↓
Save to MongoDB
    ↓
Return updated cart
```

**Example 2: Admin updates live prices**
```
Frontend → POST /api/admin/update-prices
    ↓
auth middleware → isAdmin middleware
    ↓
routes/admin.js → Update prices handler
    ↓
services/priceService.js → updateLivePrices()
    ↓
Fetch from GoldAPI.io
    ↓
Update LivePrice collection
    ↓
Recalculate all product prices
    ↓
Return updated prices
```

**Example 3: User places order**
```
Frontend → POST /api/orders
    ↓
auth middleware
    ↓
routes/orders.js → Create order handler
    ↓
Validate items & address
    ↓
Check stock for all items
    ↓
Calculate total amount
    ↓
Create order in MongoDB
    ↓
Clear user's cart
    ↓
Decrease product stock
    ↓
Return order confirmation
```
