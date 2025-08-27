# AppShare Backend

A robust Node.js backend API for the AppShare platform - a mobile app build sharing service that allows developers to upload and share .apk, .aab, and .ipa files with their teams, clients, or beta testers.

## 🚀 Features

- **File Upload**: Support for Android (.apk, .aab) and iOS (.ipa) builds
- **Secure Storage**: Local file storage with organized directory structure
- **Download Tracking**: Analytics and download statistics
- **Share Links**: Unique share IDs for easy file sharing
- **File Management**: Upload, download, delete, and metadata retrieval
- **Analytics**: Download tracking with device and browser information
- **RESTful API**: Clean, well-documented API endpoints
- **Error Handling**: Comprehensive error handling and validation
- **Security**: Helmet.js security headers and CORS configuration

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **File Upload**: Multer
- **Security**: Helmet.js, CORS
- **Logging**: Morgan
- **Environment**: dotenv

## 📁 Project Structure

```
AppShare-Backend/
├── src/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── middleware/
│   │   ├── upload.js            # File upload handling
│   │   └── errorHandler.js      # Global error handling
│   ├── models/
│   │   ├── File.js              # File data model
│   │   └── Download.js          # Download tracking model
│   ├── routes/
│   │   ├── index.js             # Main routes
│   │   └── files.js             # File-related endpoints
│   └── server.js                # Main server file
├── uploads/                      # File storage directory
├── package.json
├── env.example                   # Environment variables template
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone and navigate to the project**

   ```bash
   cd AppShare-Backend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup**

   ```bash
   cp env.example .env
   ```

   Edit `.env` file with your configuration:

   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/appshare
   JWT_SECRET=your-secret-key
   MAX_FILE_SIZE=100MB
   CORS_ORIGIN=http://localhost:5173
   ```

4. **Start MongoDB**

   ```bash
   # Local MongoDB
   mongod

   # Or use MongoDB Atlas cloud service
   ```

5. **Run the server**

   ```bash
   # Development mode with auto-restart
   npm run dev

   # Production mode
   npm start
   ```

The server will start on `http://localhost:5000`

## 📡 API Endpoints

### File Management

| Method   | Endpoint                        | Description                     |
| -------- | ------------------------------- | ------------------------------- |
| `POST`   | `/api/files/upload`             | Upload a new file               |
| `GET`    | `/api/files/:shareId`           | Get file metadata by share ID   |
| `GET`    | `/api/files/download/:filename` | Download file by filename       |
| `GET`    | `/api/files`                    | Get all files (with pagination) |
| `GET`    | `/api/files/:shareId/analytics` | Get file download analytics     |
| `DELETE` | `/api/files/:shareId`           | Delete file by share ID         |

### System

| Method | Endpoint      | Description           |
| ------ | ------------- | --------------------- |
| `GET`  | `/api/health` | Health check endpoint |
| `GET`  | `/api`        | API information       |

## 🔧 Configuration

### Environment Variables

- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment (development/production)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT tokens
- `MAX_FILE_SIZE`: Maximum file size limit
- `CORS_ORIGIN`: Allowed CORS origin
- `UPLOAD_PATH`: File upload directory

### File Upload Limits

- **Supported Formats**: .apk, .aab, .ipa
- **Default Max Size**: 100MB (configurable)
- **Storage**: Local file system with date-based organization

## 📊 Data Models

### File Model

- File metadata (name, size, type, platform)
- Share ID for public access
- Upload and expiration tracking
- Download count and analytics

### Download Model

- Download tracking and analytics
- Device and browser information
- IP address and user agent
- Timestamp and referrer data

## 🔒 Security Features

- **Helmet.js**: Security headers
- **CORS**: Cross-origin resource sharing
- **File Validation**: Type and size checking
- **Error Handling**: Secure error responses
- **Input Sanitization**: Request validation

## 🚀 Deployment

### Local Development

```bash
npm run dev
```

### Production

```bash
npm start
```

### Docker (Optional)

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## 📝 API Usage Examples

### Upload a File

```bash
curl -X POST http://localhost:5000/api/files/upload \
  -F "file=@your-app.apk"
```

### Get File Info

```bash
curl http://localhost:5000/api/files/abc123xyz
```

### Download File

```bash
curl -O http://localhost:5000/api/files/download/filename.ext
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

For support and questions:

- Create an issue in the repository
- Check the API documentation
- Review the error logs

## 🔮 Future Enhancements

- [ ] AWS S3 integration for cloud storage
- [ ] User authentication and authorization
- [ ] File expiration scheduling
- [ ] Advanced analytics dashboard
- [ ] Webhook notifications
- [ ] Rate limiting
- [ ] File compression
- [ ] CDN integration

---

**AppShare Backend** - Making mobile app sharing simple and secure! 🚀📱
