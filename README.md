# SkillSwap 🎓💻

**A Udemy-style platform to learn and share skills online.**

SkillSwap allows users to browse courses, enroll, and track learning progress.  
Built with the **MERN stack** for full-stack scalability and smooth user experience.

---

## 📌 Features

- Browse and search courses
- User authentication (signup/login)
- Admin dashboard to add/update courses
- Responsive and user-friendly UI
- RESTful API with Express and MongoDB
- Optional payment integration for premium courses

---

## 🛠️ Tech Stack

- **Frontend:** React, Context API / Redux, CSS/Bootstrap  
- **Backend:** Node.js, Express.js, MongoDB (Mongoose)  
- **Other:** JWT for authentication, bcrypt for password hashing

---

## 🚀 Installation & Setup

### Backend

1. Go to server folder:

```bash
cd server
npm install
```

2. Create `.env`:

```
MONGO_URI=<your_mongodb_uri>
JWT_SECRET=<your_jwt_secret>
PORT=5000
```

3. Start server:

```bash
npm run dev   # if using nodemon
# or
node server.js
```

### Frontend

1. Go to client folder:

```bash
cd skillswap
npm install
```

2. Start React app:

```bash
npm start
```

The app should open at `http://localhost:3000`.

---

## 📸 Demo / Screenshots

### Demo GIF
![Demo](assets/demo.gif)  <!-- Add your GIF here -->

### Screenshots
Browse courses:  
![Browse](assets/screenshot1.png)  

Course details / enroll:  
![Details](assets/screenshot2.png)  

Admin dashboard:  
![Admin](assets/screenshot3.png)

---

## ⚠️ Notes & Tips

- Backend runs on port 5000, frontend on 3000  
- Adjust `.env` values for MongoDB / JWT  
- Works best with a stable internet connection for dynamic content  
- Use modern browser for best frontend experience

---

## 🎯 Bonus: Recruiter-Friendly Highlights

- Full-stack **MERN project** demonstrating React + Node + MongoDB integration  
- Implements **authentication, authorization, and RESTful APIs**  
- Modular code for scalability and maintainability  
- Responsive and professional UI suitable for production  
- Perfect portfolio piece to showcase **frontend + backend skills**  

---

## 📬 Contact

Created by **Madhubala**  
Happy coding! 😁
