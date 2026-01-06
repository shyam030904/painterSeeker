# Deployment Guide

## Production Environment Setup

### Backend Deployment

#### Environment Variables (.env.production)
```
PORT=3000
MONGODB_URI=mongodb://your-production-db-url/painter_booking
JWT_SECRET=your-super-secure-jwt-secret-key
JWT_EXPIRE=7d
NODE_ENV=production
```

#### Docker Configuration (Dockerfile)
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
```

#### Docker Compose (docker-compose.yml)
```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - MONGODB_URI=mongodb://mongo:27017/painter_booking
    depends_on:
      - mongo
    
  mongo:
    image: mongo:6
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

volumes:
  mongo_data:
```

### Frontend Deployment

#### Build for Production
```bash
cd frontend
npm run build
```

#### Nginx Configuration
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    root /var/www/painter-booking/dist;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    location /api {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### AWS Deployment

#### Backend (Elastic Beanstalk)
1. Create application and environment
2. Upload backend code as ZIP
3. Configure environment variables
4. Set up MongoDB Atlas connection

#### Frontend (S3 + CloudFront)
1. Build Angular app: `ng build --prod`
2. Upload dist/ folder to S3 bucket
3. Configure S3 for static website hosting
4. Set up CloudFront distribution
5. Configure API Gateway for backend

### Security Checklist

- [ ] Use HTTPS in production
- [ ] Set secure JWT secret (32+ characters)
- [ ] Enable CORS only for trusted domains
- [ ] Use environment variables for secrets
- [ ] Enable MongoDB authentication
- [ ] Set up rate limiting
- [ ] Configure proper error handling
- [ ] Enable request logging
- [ ] Use helmet.js for security headers

### Performance Optimization

#### Backend
- Enable gzip compression
- Use MongoDB indexes
- Implement caching (Redis)
- Use connection pooling
- Enable request logging

#### Frontend
- Enable lazy loading
- Use OnPush change detection
- Implement virtual scrolling for large lists
- Optimize images and assets
- Use service workers for caching

### Monitoring

#### Health Checks
```javascript
// Add to server.js
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});
```

#### Logging
```javascript
// Add request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});
```