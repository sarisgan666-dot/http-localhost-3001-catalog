# Asteria Restaurant - Full Stack Website

A beautiful, modern restaurant website built with React frontend and Node.js/Express backend.

## Features

### Frontend (React)
- **Responsive Design** - Mobile-friendly interface
- **Home Page** - Hero section with featured dishes
- **Menu Page** - Browse menu items by category
- **Reservation System** - Book a table online
- **Contact Page** - Get in touch with restaurant
- **About Page** - Learn about the restaurant and team
- **Modern UI** - Elegant design with smooth transitions

### Backend (Node.js/Express)
- **REST API** - Full CRUD operations
- **Menu Management** - Manage menu items and categories
- **Reservations** - Handle table reservations
- **Contact Messages** - Process customer inquiries
- **MongoDB** - Database for data persistence

## Project Structure

```
Asteria/
├── server/               # Backend (Express + MongoDB)
│   ├── models/          # Database schemas
│   ├── routes/          # API endpoints
│   ├── server.js        # Main server file
│   ├── package.json     # Backend dependencies
│   └── .env             # Environment variables
└── client/              # Frontend (React)
    ├── public/          # Static files
    ├── src/
    │   ├── components/  # Reusable components
    │   ├── pages/       # Page components
    │   ├── styles/      # CSS files
    │   ├── api.js       # API client
    │   ├── App.js       # Main App component
    │   └── index.js     # Entry point
    └── package.json     # Frontend dependencies
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance like MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with your configuration:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/restaurant
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

4. Start the server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will open at `http://localhost:3000`

## Usage

### API Endpoints

#### Menus
- `GET /api/menus` - Get all menu items
- `GET /api/menus/category/:category` - Get items by category
- `POST /api/menus` - Create new menu item
- `PUT /api/menus/:id` - Update menu item
- `DELETE /api/menus/:id` - Delete menu item

#### Reservations
- `GET /api/reservations` - Get all reservations
- `POST /api/reservations` - Create reservation
- `PUT /api/reservations/:id` - Update reservation
- `DELETE /api/reservations/:id` - Delete reservation

#### Contact
- `POST /api/contact` - Send contact message

## Customization

### Colors
The primary color scheme uses:
- Gold: `#d4a574`
- Dark: `#2c2c2c`
- Light: `#f9f9f9`

Modify these in component CSS files to match your brand.

### Restaurant Information
Update the following:
- Restaurant name in Navbar and Footer
- Contact details in Contact page and Footer
- Opening hours in Contact and Footer
- Featured dishes on Home page
- Team members on About page

## Database Schema

### Menu
```javascript
{
  name: String,
  description: String,
  price: Number,
  category: String,
  image: String,
  available: Boolean,
  createdAt: Date
}
```

### Reservation
```javascript
{
  name: String,
  email: String,
  phone: String,
  date: Date,
  time: String,
  guests: Number,
  specialRequests: String,
  status: String,
  createdAt: Date
}
```

## Future Enhancements

- [ ] User authentication (login/signup)
- [ ] Admin dashboard for managing menu and reservations
- [ ] Photo gallery with image upload
- [ ] Email notifications for reservations
- [ ] Online payment integration
- [ ] Customer reviews and ratings
- [ ] Blog/news section
- [ ] Multi-language support
- [ ] SEO optimization
- [ ] Analytics integration

## Deployment

### Frontend (Vercel/Netlify)
1. Build the app: `npm run build`
2. Deploy to Vercel or Netlify
3. Set environment variable for API URL

### Backend (Heroku/Railway)
1. Push code to GitHub
2. Connect to deployment platform
3. Set environment variables
4. Deploy

## Support

For issues or questions, please contact: info@asteria.com

## License

This project is proprietary and belongs to Asteria Restaurant.
# http-localhost-3001-catalog
