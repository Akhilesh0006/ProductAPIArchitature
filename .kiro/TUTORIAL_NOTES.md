# ASP.NET Core + React Tutorial Notes

## Project Overview
Ye project ek full-stack application hai jisme:
- **Backend**: ASP.NET Core 9.0 (API)
- **Frontend**: React (UI)
- **Database**: SQL Server (via Entity Framework Core)

---

## Part 1: Backend Setup (ASP.NET Core)

### Database Model
```csharp
public class Product
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string Description { get; set; }
    public Double Price { get; set; }
    public int Stock { get; set; }
    public bool IsActive { get; set; }
    public DateTime Created { get; set; } = DateTime.Now;
}
```

### API Endpoint
- **URL**: `https://localhost:7268/api/products`
- **Method**: GET
- **Response**: Array of Product objects

### CORS Configuration (Program.cs)
```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact", builder =>
    {
        builder.WithOrigins("http://localhost:3000")
               .AllowAnyMethod()
               .AllowAnyHeader();
    });
});

app.UseCors("AllowReact");
```

**Kyun zaroori hai?**
- React app alag port (3000) par chalti hai
- Browser same-origin policy enforce karta hai
- CORS allow karne se cross-origin requests possible hoti hain

---

## Part 2: Frontend Setup (React)

### Project Structure
```
product-app/
├── src/
│   ├── components/
│   │   └── ProductList.js      # Products display component
│   ├── App.js                  # Main component
│   ├── index.js                # Entry point
│   └── index.css               # Global styles
└── package.json
```

### Dependencies
```json
{
  "axios": "^1.x.x",    // HTTP client for API calls
  "react": "^18.x.x",   // UI library
  "react-dom": "^18.x.x" // React DOM rendering
}
```

---

## Part 3: API Integration

### Step 1: Install Axios
```bash
npm install axios
```

### Step 2: Create Service Layer
**File**: `src/services/productService.js`
```javascript
import axios from 'axios';

const API_URL = 'https://localhost:7268/api/products';

export const fetchProducts = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};
```

**Fayde**:
- Centralized API logic
- Easy to maintain
- Reusable across components

### Step 3: Use in Component
```javascript
import { useEffect, useState } from 'react';
import { fetchProducts } from '../services/productService';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetchProducts()
      .then(data => setProducts(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Description</th>
          <th>Price</th>
          <th>Stock</th>
        </tr>
      </thead>
      <tbody>
        {products.map(product => (
          <tr key={product.id}>
            <td>{product.id}</td>
            <td>{product.name}</td>
            <td>{product.description}</td>
            <td>${product.price}</td>
            <td>{product.stock}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ProductList;
```

---

## Part 4: Common Mistakes & Fixes

### ❌ Mistake 1: Wrong URL Protocol
```javascript
// GALAT
axios.get("https//localhost:7268/api/products")

// SAHI
axios.get("https://localhost:7268/api/products")
```

### ❌ Mistake 2: Property Name Mismatch
```javascript
// GALAT - API returns lowercase 'id', not 'Id'
<td>{product.Id}</td>

// SAHI
<td>{product.id}</td>
```

### ❌ Mistake 3: No Error Handling
```javascript
// GALAT
axios.get(url).then(res => setData(res.data));

// SAHI
axios.get(url)
  .then(res => setData(res.data))
  .catch(err => console.error(err))
  .finally(() => setLoading(false));
```

### ❌ Mistake 4: Missing Dependency Array
```javascript
// GALAT - Infinite loop
useEffect(() => {
  fetchData();
});

// SAHI
useEffect(() => {
  fetchData();
}, []); // Empty array = run once on mount
```

---

## Part 5: Development Workflow

### Terminal 1: Start Backend
```bash
cd ProductAPIArchitature
dotnet run
# Output: Now listening on: https://localhost:7268
```

### Terminal 2: Start Frontend
```bash
cd product-app
npm start
# Output: Compiled successfully! On http://localhost:3000
```

### Debugging
1. **Browser Console** (F12): Check for errors
2. **Network Tab**: Inspect API requests/responses
3. **React DevTools**: Check component state
4. **Backend Logs**: Check API server logs

---

## Part 6: Environment Variables

### Create `.env` file in `product-app/`
```
REACT_APP_API_URL=https://localhost:7268/api
```

### Use in code
```javascript
const API_URL = `${process.env.REACT_APP_API_URL}/products`;
```

**Fayde**:
- Easy to switch between dev/prod
- Sensitive data nahi expose hota
- Different environments ke liye different URLs

---

## Part 7: Advanced Topics

### Custom Hook for API Calls
```javascript
// src/hooks/useFetch.js
import { useState, useEffect } from 'react';

export const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(url)
      .then(res => res.json())
      .then(data => setData(data))
      .catch(err => setError(err))
      .finally(() => setLoading(false));
  }, [url]);

  return { data, loading, error };
};
```

### Usage
```javascript
const { data: products, loading, error } = useFetch(API_URL);
```

### Error Boundary Component
```javascript
class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong!</h1>;
    }
    return this.props.children;
  }
}
```

---

## Part 8: Testing

### Unit Test Example
```javascript
// ProductList.test.js
import { render, screen } from '@testing-library/react';
import ProductList from './ProductList';

test('renders product table', () => {
  render(<ProductList />);
  expect(screen.getByText('Products List')).toBeInTheDocument();
});
```

---

## Part 9: Deployment Checklist

- [ ] Remove console.log statements
- [ ] Set production API URL in .env
- [ ] Enable HTTPS
- [ ] Configure CORS for production domain
- [ ] Add error logging service
- [ ] Optimize bundle size
- [ ] Add loading skeletons
- [ ] Test on different browsers

---

## Part 10: Useful Commands

```bash
# React
npm start              # Start dev server
npm run build          # Build for production
npm test               # Run tests
npm run eject          # Expose config (irreversible)

# ASP.NET Core
dotnet run             # Run API
dotnet build           # Build project
dotnet ef migrations add MigrationName  # Create migration
dotnet ef database update              # Apply migrations
```

---

## Quick Reference

| Concept | Frontend | Backend |
|---------|----------|---------|
| Language | JavaScript (React) | C# (ASP.NET Core) |
| Port | 3000 | 7268 |
| HTTP Client | axios/fetch | HttpClient |
| State Management | useState/useContext | Dependency Injection |
| Database | N/A | Entity Framework Core |
| API Format | JSON | JSON |

---

## Resources

- [React Docs](https://react.dev)
- [ASP.NET Core Docs](https://learn.microsoft.com/en-us/aspnet/core)
- [Axios Docs](https://axios-http.com)
- [MDN Web Docs](https://developer.mozilla.org)

---

**Last Updated**: March 8, 2026
