# 🍳 Smart Ingredient Recipe Generator

A simple React Native (Expo) application that generates an easy-to-follow recipe using AI based on the ingredients provided by the user.

## 📱 Features

- Enter 3–4 available ingredients.
- Generates a recipe using Google Gemini AI.
- Displays:
  - Recipe Title
  - Ingredients List
  - Step-by-step Instructions
- Handles invalid/non-food inputs.
- Handles empty input validation.
- Handles API and network errors.
- Simple, clean, single-screen UI.

---

## 🛠 Tech Stack

- React Native
- Expo
- TypeScript
- Google Gemini API (Gemini 2.5 Flash)

---

## 📂 Project Structure

```
app/
 ├── _layout.tsx
 └── index.tsx

assets/
.env.example
package.json
README.md
```

---

## 🚀 Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/12106457/ai-recipe-generator-app.git
cd ai-recipe-generator-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create a `.env` file

Copy the example file:

```bash
cp .env.example .env
```

Add your Gemini API key:

```env
EXPO_PUBLIC_GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

You can generate a free Gemini API key from:

https://aistudio.google.com/

### 4. Start the application

```bash
npx expo start
```

Scan the QR code using the Expo Go app on Android or iOS, or run it on an emulator.

---

## 🧪 Example Input

```
Chicken, Rice, Broccoli, Soy Sauce
```

Example Output

```
Recipe Title:
Simple Soy Chicken Rice

Ingredients:
- Chicken
- Rice
- Broccoli
- Soy Sauce

Instructions:
1. Cook the rice.
2. Cook the chicken.
3. Stir-fry broccoli.
4. Combine with soy sauce and serve.
```

---

## ⚠️ Edge Cases Handled

- Empty input validation
- Invalid or non-food items (e.g., phone, soap, laptop)
- API errors
- Network failures
- Invalid AI response handling
