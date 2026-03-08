---
inclusion: auto
fileMatchPattern: "product-app/src/**/*.js"
---

# ASP.NET Core + React Integration Guide

## Project Structure

```
product-app/
├── src/
│   ├── components/          # Reusable React components
│   ├── services/            # API service layer
│   ├── hooks/               # Custom React hooks
│   ├── utils/               # Utility functions
│   ├── App.js               # Main app component
│   └── index.js             # Entry point
└── package.json
```

## API Integration Best Practices

### 1. Environment Configuration
- Use `.env` files for API base URL
- Never hardcode URLs in components
- Example: `REACT_APP_API_URL=https://localhost:7268/api`

### 2. Service Layer Pattern
Create `src/services/api.js` for centralized API calls:
```javascript
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getProducts = () => apiClient.get('/products');
export const getProduct = (id) => apiClient.get(`/products/${id}`);
export const createProduct = (data) => apiClient.post('/products', data);
export const updateProduct = (id, data) => apiClient.put(`/products/${id}`, data);
export const deleteProduct = (id) => apiClient.delete(`/products/${id}`);
```

### 3. Component Usage
- Import from service layer, not direct axios calls
- Handle loading and error states
- Use try-catch with async/await or .then/.catch

### 4. Error Handling
```javascript
.catch(error => {
  if (error.response) {
    console.error('API Error:', error.response.status, error.response.data);
  } else if (error.request) {
    console.error('No response from server');
  } else {
    console.error('Error:', error.message);
  }
});
```

## Component Standards

### Naming Conventions
- Components: PascalCase (ProductList.js)
- Functions/variables: camelCase (getProducts, productList)
- Constants: UPPER_SNAKE_CASE (API_BASE_URL)
- Props: camelCase (productId, onDelete)

### State Management
- Use `useState` for local component state
- Use `useEffect` for side effects (API calls)
- Dependency array must be specified: `useEffect(() => {...}, [])`

### Props Validation
```javascript
import PropTypes from 'prop-types';

ProductList.propTypes = {
  products: PropTypes.array.isRequired,
  onDelete: PropTypes.func,
};
```

## ASP.NET Core Configuration

### CORS Setup (Program.cs)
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

### API Response Format
- Use consistent DTO structure
- Return proper HTTP status codes
- Include error messages in response

## Common Issues & Solutions

### CORS Errors
- Ensure ASP.NET Core CORS is configured
- Check allowed origins match React dev server URL
- Verify API URL protocol (https vs http)

### Property Name Mismatches
- API returns: `id`, `name`, `description`, `price`, `stock` (C# properties)
- React must use exact same names (case-sensitive)
- Use DTOs to control serialization

### Loading States
Always implement:
```javascript
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

useEffect(() => {
  setLoading(true);
  fetchData()
    .then(data => setProducts(data))
    .catch(err => setError(err.message))
    .finally(() => setLoading(false));
}, []);
```

## Development Workflow

1. Start ASP.NET Core API: `dotnet run` (runs on https://localhost:7268)
2. Start React app: `npm start` (runs on http://localhost:3000)
3. Check browser console for errors
4. Use browser DevTools Network tab to inspect API calls
5. Verify CORS headers in response

## Security Considerations

- Never commit `.env` files with sensitive data
- Use HTTPS in production
- Validate input on both client and server
- Implement authentication/authorization
- Use secure headers (CORS, CSP, etc.)
