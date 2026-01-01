## Setup

To Setup this project run

```bash
## set the package.json 
npm init -y

## install required packages (powershell)

## to install specific versions

npm install @babel/plugin-proposal-private-property-in-object@^7.21.11 @testing-library/jest-dom@^5.17.0 @testing-library/react@^13.4.0 @testing-library/user-event@^13.5.0 axios@^1.6.0 bootstrap@^5.3.0 dotenv@^16.3.1 express@^4.18.2 gh-pages@^5.0.0 highcharts@^11.4.8 highcharts-react-official@^3.2.1 react@^18.2.0 react-dom@^18.2.0 react-paginate@^8.2.0 react-responsive-masonry@^2.1.7 react-router-dom@^6.14.2 react-scripts@^5.0.1 react-slick@^0.29.0 reactstrap@^9.2.0 remixicon@^2.5.0 slick-carousel@^1.8.1 web-vitals@^2.1.4

## to install without the specific version 

npm install @babel/plugin-proposal-private-property-in-object @testing-library/jest-dom @testing-library/react @testing-library/user-event axios bootstrap dotenv express gh-pages highcharts highcharts-react-official react react-dom react-paginate react-responsive-masonry react-router-dom react-scripts react-slick reactstrap remixicon slick-carousel web-vitals

cd frontend
npm run build
npm start
```

## Environment Variables
```
REACT_APP_BASE_URL=http://localhost:4000/api/v1
```

## Features

- **Tours Listing:** Display a list of available tours for users to explore.
- **Featured Tours:** Highlight and showcase special or popular tours on the homepage.
- **Tour Details:** Provide comprehensive information about each tour, including description, itinerary, price, and more.
- **Gallery:** Showcase high-quality images and videos of destinations and tour experiences.
- **User Authentication:** Allow users to create accounts and log in to access personalized features.
- **Booking System:** Enable users to book tours online with a secure and easy-to-use booking system.
- **Search Tours:** Implement a search functionality to help users find specific tours based on their preferences.
- **Reviews and Ratings:** Allow users to leave reviews and ratings for tours they have experienced.
- **Responsive Design:** Ensure the website is optimized for various devices, including desktops, tablets, and smartphones.
- **Newsletter Signup:** Allow users to subscribe to a newsletter to receive updates and promotions.
- **User Reviews and Testimonials:** Showcase positive reviews and testimonials from previous customers to build trust.
- **Contact Form:** Provide a contact form for users to get in touch with inquiries or feedback.
- **Alerts:** Appropriate alerts of errors and success for better user experience.
- **FAQ's:** Include a frequently asked questions (FAQ) section to address common queries from users.

## Tech Stack

**Client:** React, Bootstrap, Reactstrap, Remix Icons

**Server:** Node.js, Express

**Database:** MongoDB

