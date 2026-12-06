FROM node:18-alpine

WORKDIR /app

# প্যাকেজ ফাইল কপি করে ইনস্টল করা
COPY package*.json ./
RUN npm install

# বাকি কোড কপি করা
COPY . .

EXPOSE 3000
CMD ["npm", "start"]