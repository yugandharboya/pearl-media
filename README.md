# Pear Media AI Prototype

## Project Overview

This project is a simple web application that uses AI to generate images.

It supports two main features:

1. Generate image from text
2. Generate image variations from uploaded image

---

## Workflows

### 1. Text Workflow

- User enters a text prompt
- AI improves the prompt into 3 better prompts
- Each prompt includes:
  - lighting
  - camera angle
  - style
  - mood
- User selects one prompt
- Image is generated based on selected prompt

---

### 2. Image Workflow

- User uploads an image
- AI analyzes the image and understands:
  - subject
  - background
  - lighting
  - style
  - mood
- AI creates 3 improved prompts based on the image
- User selects one prompt
- New image is generated

👉 User can also generate image directly without enhancement

---

## Features

- Two workflows (Text + Image)
- AI prompt enhancement
- Image analysis using AI
- Select prompt using radio buttons
- Generate image from selected prompt
- Loading and error handling

---

## APIs Used

### 1. Google Gemini

- Model: gemini-2.5-flash
- Used for:
  - Text improvement
  - Image analysis

### 2. Stability AI

- Model: Stable Diffusion 3
- Used for:
  - Image generation

---

## Tech Stack

- React (Vite)
- CSS
- Gemini API
- Stability AI API
- Vercel (for deployment)

---

## Live Project

https://pearmedia-ai-prototype-beryl.vercel.app/

## Project Structure

src/
components/

- ImageCard
- Navbar
- WorkflowText
- WorkflowImage

utils/

- apiHelpers.js

App.jsx
main.jsx

---

## Setup Instructions

1. Clone project

git clone https://github.com/your-username/your-repo-name

2. Install packages

npm install

3. Create .env file

VITE_GEMINI_KEY=your_key
VITE_STABILITY_KEY=your_key

4. Run project

npm run dev
