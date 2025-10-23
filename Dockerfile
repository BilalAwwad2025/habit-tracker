# Step 1: Use the official Nginx image
FROM nginx:alpine

# Step 2: Set working directory inside the container
WORKDIR /usr/share/nginx/html

# Step 3: Remove the default Nginx website
RUN rm -rf ./*

# Step 4: Copy the React build folder into the Nginx HTML directory
COPY build/ .

# Step 5: Expose port 80 (where Nginx runs)
EXPOSE 80

# Step 6: Start Nginx
CMD ["nginx", "-g", "daemon off;"]
