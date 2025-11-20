
# Project API Documentation

This project contains two APIs: Math API and Quotes API

---

## Math API

### 1. Circle
**GET** `/math/circle/:radius`  
Returns area and circumference.

**Example:** `/math/circle/2`  
```json
{ "area": 12.566, "circumference": 12.566 }
2. Rectangle
GET /math/rectangle/:width/:height
Returns area and perimeter.

Example: /math/rectangle/4/2

json
Copy code
{ "area": 8, "perimeter": 12 }
3. Power
GET /math/power/:base/:exponent (?root=true optional)

Example: /math/power/4/2

json
Copy code
{ "result": 16 }
Example with root: /math/power/9/2?root=true

json
Copy code
{ "result": 81, "root": 3 }

## Quotes API

### 1. Fetch Categories
**GET** `/quotebook/categories`  
Returns plain text list of categories.

**Example Response:**
A possible category is successQuotes
A possible category is perseveranceQuotes
A possible category is happinessQuotes

css
Copy code

### 2. Random Quote
**GET** `/quotebook/quote/:category`  

**Example Response:**
```json
{
  "quote": "The way to get started is to quit talking and begin doing.",
  "author": "Walt Disney"
}
Error: Invalid category

json
Copy code
{ "error": "no category listed for invalidCategory" }
3. Add New Quote
POST /quotebook/quote/new
Body: { "category": "...", "quote": "...", "author": "..." }

Success Response: Success!
Error Response:

json
Copy code
{ "error": "invalid or insufficient user input" }
yaml
Copy code

---

✅ After these steps:

1. Save the updated `app.js`  
2. Save `docs.md` inside `server/backend`  
3. Run your server:  

```bash
npm run dev --prefix backen