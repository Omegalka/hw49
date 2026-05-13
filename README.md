# Express MVC Server

This project is a basic server built with Node.js and Express.js.  
The server uses a modular MVC-style structure with separate routes and controllers.

## Technologies

- Node.js
- Express.js
- TypeScript
- MongoDB Atlas
- Mongoose
- dotenv
- EJS
- Passport.js
- express-session
- npm

This update adds:

- MongoDB Atlas connection
- Mongoose integration

To check that MongoDB data is displayed on a page, open http://localhost:3000/mongo-products in the browser. This page should render products from the MongoDB Atlas products collection using an EJS template. If the collection has documents, they should appear as product cards. If the collection is empty, the page should show a message that no products were found.

To check reading data as JSON, run curl http://localhost:3000/mongo-products/json in the terminal. The expected response should contain a message like Products received successfully, a count field, and a data array with products from MongoDB. This route uses find with projection, so only selected product fields are returned.

To check creating one document, run a POST request to /mongo-products/insert-one. For example, use curl -X POST http://localhost:3000/mongo-products/insert-one -H "Content-Type: application/json" -d "{\"name\":\"Tablet Pro\",\"price\":350,\"category\":\"Electronics\",\"description\":\"A powerful tablet for work and entertainment.\"}". The expected response should say One product inserted successfully. After that, run curl http://localhost:3000/mongo-products/json again and check that the new product appears in the list.

To check creating many documents, run a POST request to /mongo-products/insert-many. For example, use curl -X POST http://localhost:3000/mongo-products/insert-many -H "Content-Type: application/json" -d "{\"products\":[{\"name\":\"Mouse Pro\",\"price\":45,\"category\":\"Accessories\",\"description\":\"Wireless mouse for daily work.\"},{\"name\":\"USB-C Hub\",\"price\":60,\"category\":\"Accessories\",\"description\":\"Multi-port USB-C hub for laptops.\"}]}". The expected response should say Many products inserted successfully and show insertedCount. Then check /mongo-products/json again to confirm that both products were added.

To check updating one document, first get a real MongoDB _id from curl http://localhost:3000/mongo-products/json. Then use that ID in the update route, for example curl -X PATCH http://localhost:3000/mongo-products/update-one/PRODUCT_ID -H "Content-Type: application/json" -d "{\"price\":777}". Replace PRODUCT_ID with the real _id. The expected response should show matchedCount: 1 and modifiedCount: 1. Then check the JSON route again and confirm that the product price changed.

To check updating many documents, use the /mongo-products/update-many route. For example, run curl -X PATCH http://localhost:3000/mongo-products/update-many -H "Content-Type: application/json" -d "{\"category\":\"Accessories\",\"updateData\":{\"description\":\"Updated by updateMany.\"}}". This should update all products with the category Accessories. The expected response should show how many documents were matched and modified. Then check /mongo-products/json again and confirm that all matching products were updated.

To check replacing one document, first copy a real product _id from /mongo-products/json. Then run curl -X PUT http://localhost:3000/mongo-products/replace-one/PRODUCT_ID -H "Content-Type: application/json" -d "{\"name\":\"Replaced Product\",\"price\":999,\"category\":\"Replaced\",\"description\":\"This product was fully replaced.\"}". Replace PRODUCT_ID with the real _id. The expected response should show matchedCount: 1 and modifiedCount: 1. After that, check /mongo-products/json and confirm that the whole product document was replaced with the new data.

To check deleting one document, first create or choose a product that can be safely deleted. Copy its _id from /mongo-products/json, then run curl -X DELETE http://localhost:3000/mongo-products/delete-one/PRODUCT_ID. Replace PRODUCT_ID with the real _id. The expected response should show deletedCount: 1. Then check /mongo-products/json again and confirm that this product no longer appears in the list.

To check deleting many documents, it is best to create test products with a special category first. For example, create products with the category DeleteManyTest, then run curl -X DELETE http://localhost:3000/mongo-products/delete-many -H "Content-Type: application/json" -d "{\"category\":\"DeleteManyTest\"}". The expected response should show how many documents were deleted. Then check /mongo-products/json again and confirm that all products with this category were removed.