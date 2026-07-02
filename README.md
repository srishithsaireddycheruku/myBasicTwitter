# 🐦 React Twitter Clone

A simple Twitter-like application built with **React** that demonstrates modern React concepts such as **Hooks**, **Memoization**, **State Management**, and **Component Optimization**.

## 🚀 Features

- Display a list of tweets
- Add new tweets
- Edit existing tweets
- Sort tweets by creation date
- Random like count generation for new tweets
- Responsive and clean UI
- Optimized rendering using `React.memo`
- Performance optimization using `useCallback`

---

## 🛠️ Tech Stack

- React
- JavaScript (ES6+)
- CSS
- React Hooks

---

## 📂 Project Structure

```
src/
│
├── components/
│   ├── AddTweet.jsx
│   ├── Tweet.jsx
│   ├── TweetList.jsx
│   └── Twitter.jsx
│
├── CSS/
│   ├── Tweet.css
│   └── TweetList.css
│
├── App.jsx
└── main.jsx
```

---

## 📸 Features Overview

### 📝 Add Tweet

- Users can add a new tweet.
- Each newly added tweet is assigned:
  - Unique ID
  - Random like count
  - Current timestamp

---

### ✏️ Edit Tweet

- Click **Edit** to modify the tweet content.
- Click **Save** to finish editing.

---

### 📅 Sort Tweets

Sorts all tweets by their creation time, showing the latest tweets first.

---

### ⚡ Performance Optimizations

The project demonstrates React optimization techniques:

#### React.memo

Used to prevent unnecessary re-renders.

```jsx
const MemoisedAddTweet = memo(AddTweet);
const MemoisedTweet = memo(Tweet);
```

---

#### useCallback

Memoizes callback functions to avoid recreating them on every render.

```jsx
const handleEditTweet = useCallback(() => {
    ...
}, [tweets]);
```

---

## 🧠 React Concepts Covered

- Functional Components
- Props
- State Management (`useState`)
- Event Handling
- Lists & Keys
- Conditional Rendering
- Controlled Components
- React.memo
- useCallback
- Immutable State Updates

---

## ▶️ Getting Started

### Clone the repository

```bash
git clone https://github.com/yourusername/react-twitter-clone.git
```

### Navigate into the project

```bash
cd react-twitter-clone
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

The application will be available at:

```
http://localhost:5173
```

---

## 📷 Screenshots

Add screenshots of your application here.

Example:

```
screenshots/
├── home.png
├── edit-tweet.png
└── add-tweet.png
```

---

## 🔮 Future Improvements

- Delete tweets
- Like button functionality
- Persist tweets using Local Storage
- Backend integration
- User authentication
- Dark mode
- Search tweets
- Pagination
- Filter tweets

---

---

## 📚 Learning Outcomes

This project helped reinforce:

- React component architecture
- Hook-based state management
- Memoization techniques
- Rendering optimization
- Immutable state updates
- Component communication via props

---

## 👨‍💻 Author

**Srishith Sai Reddy Cheruku**

GitHub: https://github.com/srishithsaireddycheruku

LinkedIn: https://www.linkedin.com/in/srishith-sai-reddy-cheruku-7618b8314/

---

## ⭐ If you like this project

Give this repository a ⭐ on GitHub!
