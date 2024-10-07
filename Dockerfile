# Use the official Node.js 20 image as a base
FROM node:20-alpine

# Create app directory
WORKDIR /usr/src/app

# Install app dependencies
COPY package*.json ./
RUN npm install

# Copy app source code
COPY . .

# Expose the port the app runs on
EXPOSE 8000

# Start the app
CMD [ "npm", "start" ]
