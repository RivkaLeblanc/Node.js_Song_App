# Song App

A web application for managing songs, built with Node.js, Express, and EJS.

## Features

- User authentication (register, login)
- Admin-only add, edit, and delete controls
- Search and genre filtering
- Personal favorites
- Spotify track search and embedded playback
- Song details page with YouTube fallback

## Installation

1. Clone the repository:
   ```
   git clone https://github.com/RivkaLeblanc/My-Projects.git
   cd webProject-songApp
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up environment variables:
   - Create a `.env` file in the root directory
   - Add your MongoDB URI, JWT secret, and Spotify app credentials.
     Example:
     ```
     MONGODB_URI=mongodb://localhost:27017/songapp
   ACCESS_TOKEN_SECRET=your_secret_key
   SPOTIFY_CLIENT_ID=your_spotify_client_id
   SPOTIFY_CLIENT_SECRET=your_spotify_client_secret
     ```

4. Run the application:
   ```
   npm start
   ```

To get Spotify credentials, create an application in the Spotify Developer Dashboard. The app uses the Client Credentials flow for track search; user Spotify login is not required. Existing songs can keep their YouTube links, while new songs can use a Spotify track URL to enable the embedded player.

## Usage

- Navigate to the app in your browser
- Register a new account or login
- Add new songs, edit existing ones, and view song details

## Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: bcrypt, JSON Web Tokens (JWT)
- **Frontend**: EJS templating engine
- **Other**: cookie-parser, dotenv

## Project Structure

- `app.js`: Main application file
- `controllers/`: Route handlers for auth and songs
- `models/`: Mongoose models for users and songs
- `routers/`: Express routers
- `views/`: EJS templates
- `middleware/`: Custom middleware
- `db/`: Database configuration

## Contributing

Feel free to contribute by submitting issues or pull requests.

## License

This project is licensed under the ISC License.