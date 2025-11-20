# Project API Documentation

This project contains two APIs: Math API and Quotes API.

---

## Math API

### 1. Circle
**GET** `/math/circle/:radius`  
Returns area and circumference.

**Example:** `/math/circle/2`  
```json
{ 
  "radius": 2,
  "area": 12.566,
  "circumference": 12.566
}
```
2. Rectangle
GET /math/rectangle/:width/:height
Returns area and perimeter.

Example: /math/rectangle/4/2

```json
{
  "width": 4,
  "height": 2,
  "area": 8,
  "perimeter": 12
}
```
3. Power
GET /math/power/:base/:exponent
Optional query param: ?root=2

Example: /math/power/4/2
```json
{ "result": 16 }
```
Example with root: /math/power/9/2?root=2
```json
{ "result": 9, "root": 3 }
```
Quotes API
1. Fetch Categories
GET /quotebook/categories
Returns plain text list of categories.

Example Response:
A possible category is successQuotes
A possible category is perseveranceQuotes
A possible category is happinessQuotes


2. Random Quote
GET /quotebook/quote/:category

Example Response:
```json
{
  "quote": "The way to get started is to quit talking and begin doing.",
  "author": "Walt Disney"
}
```
Error Response (invalid category):
```json
{ "error": "no category listed for invalidCategory" }
```
3. Add New Quote
POST /quotebook/quote/new
Body:
```json
{ "category": "...", "quote": "...", "author": "..." }
```
Success Response:


Success!
Error Response:

```json
{ "error": "invalid or insufficient user input" }
```
Notes:
Save app.js with all endpoints.

Save this docs.md inside server/backend.

```bash
Run server:
npm run dev --prefix server/backend
