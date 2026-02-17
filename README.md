## Google Docs Copy
This project aims to replicate the UI and functionality of google docs document editor as closely as possible. It is designed to relatively simple 
but organized and provide easy framework for scaling its functionality.

## Project Architecture

The frontend of this project is built using React with typescript and tailwind for css styling. The pages directory defines each of the pages of the site which are assigned
a specific url path. The Document folder contains the primary page while Home is a barebones interface to navigate between documents. The components directory contains
React components that are designed to be used multiple times across the site with flexibility in their props to make them 
easily reausable. Vite is used for ease of development in local deployments.

The backend uses fastapi with a SQLModel database. This project is small so it only containts the Documents route which contains the models, schema, and routes
for I/O with the database.

## Local Deployment Quick Start

To run this application locally for development purposes, follow these steps assuming you have the latest versions of Conda and Node.js installed:

1.  Clone the repository in the desired directory
   

3.  Setup frontend:

    ```bash
    cd frontend/
    npm install
    npm run dev
    ```

4.  In a new tab Setup backend:
    ```bash
    cd backend/
    conda create --name GoogleDocsClopy
    conda activate GoogleDocsClopy
    conda install fastapi uvicorn sqlmodel sqlalchemy passlib pydantic bcrypt==4.3.0 python-jose aiosqlite
    uvicorn app.main:app --reload
    ```

    The application should now be running on a local port (likely http://localhost:5173/).

---

