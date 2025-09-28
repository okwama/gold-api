# Gold Standard Cars - Currency API

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm run start:dev
   ```

3. **Server will run on:** `http://localhost:3001`

## 📊 Currency API Endpoints

### Base URL: `http://localhost:3001/api/currency`

### 1. Get Exchange Rate
```http
GET /api/currency/rate?from=USD&to=EUR
```
**Response:**
```json
{
  "fromCurrency": "USD",
  "toCurrency": "EUR",
  "rate": 0.85,
  "timestamp": "2024-01-15T10:30:00.000Z",
  "source": "exchangerate-api.com"
}
```

### 2. Convert Currency
```http
POST /api/currency/convert
Content-Type: application/json

{
  "amount": 1000,
  "fromCurrency": "USD",
  "toCurrency": "EUR"
}
```
**Response:**
```json
{
  "originalAmount": 1000,
  "convertedAmount": 850.00,
  "fromCurrency": "USD",
  "toCurrency": "EUR",
  "exchangeRate": 0.85,
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### 3. Quick Convert (Query Parameters)
```http
GET /api/currency/quick-convert?amount=1000&from=USD&to=EUR
```

### 4. Batch Convert
```http
POST /api/currency/batch-convert
Content-Type: application/json

{
  "amounts": [1000, 2000, 3000],
  "fromCurrency": "USD",
  "toCurrency": "EUR"
}
```

### 5. Get Supported Currencies
```http
GET /api/currency/supported
```
**Response:**
```json
[
  {
    "code": "USD",
    "name": "US Dollar",
    "symbol": "$",
    "locale": "en-US"
  },
  {
    "code": "EUR",
    "name": "Euro",
    "symbol": "€",
    "locale": "de-DE"
  }
]
```

### 6. Check if Currency is Supported
```http
GET /api/currency/supported/USD
```
**Response:**
```json
{
  "supported": true
}
```

## 🔧 Features

- **Real-time Exchange Rates**: Fetches live rates from external APIs
- **Intelligent Caching**: 1-hour cache for performance
- **Fallback System**: Mock rates if APIs are unavailable
- **Batch Processing**: Convert multiple amounts at once
- **Error Handling**: Graceful degradation and proper error messages
- **Validation**: Input validation with DTOs

## 🌍 Supported Currencies

- USD (US Dollar)
- EUR (Euro)
- GBP (British Pound)
- JPY (Japanese Yen)
- CAD (Canadian Dollar)
- AUD (Australian Dollar)
- CHF (Swiss Franc)
- SEK (Swedish Krona)
- NOK (Norwegian Krone)
- DKK (Danish Krone)

## 🔌 Integration with Frontend

The frontend can now make API calls to convert prices:

```typescript
// Example frontend integration
const convertPrice = async (amount: number, fromCurrency: string, toCurrency: string) => {
  const response = await fetch('http://localhost:3001/api/currency/convert', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      amount,
      fromCurrency,
      toCurrency,
    }),
  });
  
  const result = await response.json();
  return result.convertedAmount;
};
```

## 🚀 Next Steps

1. **Add Database Integration**: Connect to MySQL for car data
2. **Implement Car Endpoints**: Create car CRUD operations with currency conversion
3. **Add Authentication**: Secure the API endpoints
4. **Rate Limiting**: Add rate limiting for production use
5. **Monitoring**: Add logging and monitoring
