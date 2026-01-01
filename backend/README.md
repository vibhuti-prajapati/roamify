
## Setup

To Setup this project run

```bash
cd Backend

## set the package.json 
npm init -y

## install required packages (powershell)

npm install @babel/plugin-proposal-private-property-in-object@7.21.11 @testing-library/jest-dom@5.17.0 @testing-library/react@13.4.0 @testing-library/user-event@13.5.0 axios@1.6.0 bootstrap@5.3.0 dotenv@16.3.1 express@4.18.2 gh-pages@5.0.0 highcharts@11.4.8 highcharts-react-official@3.2.1 react@18.2.0 react-dom@18.2.0 react-paginate@8.2.0 react-responsive-masonry@2.1.7 react-router-dom@6.14.2 react-scripts@5.0.1 react-slick@0.29.0 reactstrap@9.2.0 remixicon@2.5.0 slick-carousel@1.8.1 web-vitals@2.1.4

npm install bcrypt bcryptjs cookie-parser cors crypto dotenv express jsonwebtoken mongodb mongoose nodemailer nodemon


## put the tour data inside the tour collection in mongoDB
## you can find the data array when you scroll down to line :78 on this file (README.md)

## after installing the required packages you can run the project  using one the following command evrytime by being in backend directory
node index.js 
-----or------
npm run dev   ##recomended to use 
```

## Environment Variables

PORT=4000
MONGO_URI=mongodb://localhost:27017/universal
JWT_SECRET=S3cUr3K3y!234
EMAIL_USER=help.roamify@gmail.com 
EMAIL_PASS=zmjt fulh uimj ugkk
EMAIL_ENABLED=true


## Backend Features

- **API Endpoints:** Define API endpoints to handle various operations, such as tours listing, user authentication, booking management, and handling contact form submissions.

- **User Authentication:** Implement user authentication using JSON Web Tokens (JWT) to allow users to create accounts, log in, and access personalized features.

- **Database Integration:** Integrate MongoDB, a NoSQL database, to store data related to tours, user profiles, bookings, and contact inquiries.

- **Express Middleware:** Utilize Express middleware for tasks such as handling CORS, parsing request bodies, and logging.

- **CRUD Operations:** Set up CRUD (Create, Read, Update, Delete) operations to manage tour data, user profiles, and contact form entries.

- **Error Handling:** Implement error handling middleware to provide appropriate responses for various types of errors.

- **Search Functionality:** Implement search functionality to help users find specific tours based on various criteria, such as location.

- **Authentication Middleware:** Create middleware to protect certain routes and ensure that only authenticated users can access specific resources.

- **Authorization:** Set up authorization to control access to certain routes and features based on user roles.

- **Validation:** Implement data validation to ensure that incoming data meets the required format and criteria.

- **Contact Form Handling:** Handle contact form submissions from users and store the inquiries in the database for later review.

- **Error Logging:** Implement logging mechanisms to track and log errors and server activities for monitoring and debugging.

- **Deployment:** Prepare the backend server for deployment to a hosting service, ensuring it is secure and performant in a production environment.

These backend features work in conjunction with the frontend to provide a seamless and fully functional Tours & Travels web application.


## Tech Stack

**Client:** React, Bootstrap, Reactstrap, Remix Icons

**Server:** Node.js, Express

**Database:** MongoDB


## tours data (json) for mongo compass

[
  {
    "title": "Westminister Bridge",
    "city": "London",
    "address": "Somewhere in London",
    "distance": 300,
    "price": 90000,
    "maxGroupSize": 10,
    "desc": "this is the description",
    "reviews": [],
    "photo": "tour01.jpeg",
    "featured": true
  },
  {
    "title": "Bali, Indonesia",
    "city": "Bali",
    "address": "Somewhere in Indonesia",
    "distance": 400,
    "price": 22000,
    "maxGroupSize": 8,
    "desc": "this is the description",
    "reviews": [],
    "photo": "tour02.jpeg",
    "featured": true
  },
  {
    "title": "Snowy Mountains, Thailand",
    "city": "Bangkok",
    "address": "Somewhere in Thailand",
    "distance": 500,
    "price": 22000,
    "maxGroupSize": 8,
    "desc": "this is the description",
    "reviews": [],
    "photo": "tour03.jpg",
    "featured": true
  },
  {
    "title": "Beautiful Sunrise, Thailand",
    "city": "Phuket",
    "address": "Somewhere in Thailand",
    "distance": 500,
    "price": 22000,
    "maxGroupSize": 8,
    "desc": "this is the description",
    "reviews": [],
    "photo": "tour04.jpg",
    "featured": true
  },
  {
    "title": "Nusa Pendia Bali, Indonesia",
    "city": "Bali",
    "address": "Somewhere in Indonesia",
    "distance": 500,
    "price": 18000,
    "maxGroupSize": 8,
    "desc": "blah blah blah",
    "reviews": [],
    "photo": "tour05.jpg",
    "featured": true
  },
  {
    "title": "Cherry Blossoms Spring",
    "city": "Tokyo",
    "address": "Somewhere in Japan",
    "distance": 500,
    "price": 40000,
    "maxGroupSize": 8,
    "desc": "blah blah blah",
    "reviews": [],
    "photo": "tour06.webp",
    "featured": true
  },
  {
    "title": "Holmen Lofoten, France",
    "city": "Paris",
    "address": "Somewhere in France",
    "distance": 500,
    "price": 60000,
    "maxGroupSize": 8,
    "desc": "balh blah blah",
    "reviews": [],
    "photo": "tour07.webp",
    "featured": true
  },
  {
    "title": "Cox's Bazar Sea Beach",
    "city": "Chittagong",
    "address": "Somewhere in Chittagong",
    "distance": 500,
    "price": 25000,
    "maxGroupSize": 8,
    "desc": "balh blah blah",
    "reviews": [],
    "photo": "tour08.jpg",
    "featured": false
  }
]


## tours data (MQL) for mongo shell 

db.yourCollectionName.insertMany([
  {
    "title": "Westminister Bridge",
    "city": "London",
    "address": "Somewhere in London",
    "distance": 300,
    "price": 90000,
    "maxGroupSize": 10,
    "desc": "this is the description",
    "reviews": [],
    "photo": "tour01.jpeg",
    "featured": true
  },
  {
    "title": "Bali, Indonesia",
    "city": "Bali",
    "address": "Somewhere in Indonesia",
    "distance": 400,
    "price": 22000,
    "maxGroupSize": 8,
    "desc": "this is the description",
    "reviews": [],
    "photo": "tour02.jpeg",
    "featured": true
  },
  {
    "title": "Snowy Mountains, Thailand",
    "city": "Bangkok",
    "address": "Somewhere in Thailand",
    "distance": 500,
    "price": 22000,
    "maxGroupSize": 8,
    "desc": "this is the description",
    "reviews": [],
    "photo": "tour03.jpg",
    "featured": true
  },
  {
    "title": "Beautiful Sunrise, Thailand",
    "city": "Phuket",
    "address": "Somewhere in Thailand",
    "distance": 500,
    "price": 22000,
    "maxGroupSize": 8,
    "desc": "this is the description",
    "reviews": [],
    "photo": "tour04.jpg",
    "featured": true
  },
  {
    "title": "Nusa Pendia Bali, Indonesia",
    "city": "Bali",
    "address": "Somewhere in Indonesia",
    "distance": 500,
    "price": 18000,
    "maxGroupSize": 8,
    "desc": "blah blah blah",
    "reviews": [],
    "photo": "tour05.jpg",
    "featured": true
  },
  {
    "title": "Cherry Blossoms Spring",
    "city": "Tokyo",
    "address": "Somewhere in Japan",
    "distance": 500,
    "price": 40000,
    "maxGroupSize": 8,
    "desc": "blah blah blah",
    "reviews": [],
    "photo": "tour06.webp",
    "featured": true
  },
  {
    "title": "Holmen Lofoten, France",
    "city": "Paris",
    "address": "Somewhere in France",
    "distance": 500,
    "price": 60000,
    "maxGroupSize": 8,
    "desc": "balh blah blah",
    "reviews": [],
    "photo": "tour07.webp",
    "featured": true
  },
  {
    "title": "Cox's Bazar Sea Beach",
    "city": "Chittagong",
    "address": "Somewhere in Chittagong",
    "distance": 500,
    "price": 25000,
    "maxGroupSize": 8,
    "desc": "balh blah blah",
    "reviews": [],
    "photo": "tour08.jpg",
    "featured": false
  }
]);
