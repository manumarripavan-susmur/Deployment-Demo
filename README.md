# Tax.Help (Shiva Berla) - Project Run Instructions

This project is built using a modern, high-performance **Vanilla Web Stack** (HTML5, CSS3, and ES6 JavaScript). It is extremely lightweight, requires **zero build compilation/transpilation steps**, and has no heavy dependency folders (`node_modules`) to copy.

Here is the step-by-step guide to run this project on another laptop.

---

## Step 1: Copy the Project Files

Copy the entire project folder to the other laptop. Ensure you have the following file structure in your directory:

```text
Taxation/
├── assets/
│   └── hero_advisor.png   <-- The generated tax consultant image
├── index.html             <-- Main HTML containing Login and SPA views
├── index.css              <-- Styles, CSS variables, and layout animations
├── index.js               <-- Router, Withholding Calculator, and Status Tracker logic
└── README.md              <-- This instruction guide
```

---

## Step 2: Choose How to Run the Server

While you can open `index.html` directly in a browser by double-clicking it, running it via a local development server is highly recommended to ensure paths and security controls resolve properly.

Choose **ONE** of the following simple methods based on what is installed on the target laptop:

### Option A: Using Node.js (Recommended)
If the target laptop has **Node.js** installed:
1. Open your terminal (PowerShell, Command Prompt, or Terminal).
2. Navigate to the project directory:
   ```bash
   cd "path/to/Taxation"
   ```
3. Run the following command to download and launch a local server instantly:
   ```bash
   npx http-server -p 8080
   ```
4. Open your browser and navigate to:
   [http://localhost:8080](http://localhost:8080)

---

### Option B: Using Python
If the target laptop has **Python** installed (default on macOS/Linux, common on Windows):
1. Open your terminal.
2. Navigate to the project directory:
   ```bash
   cd "path/to/Taxation"
   ```
3. Start Python's built-in HTTP server:
   - On Windows:
     ```bash
     python -m http.server 8080
     ```
   - On macOS/Linux:
     ```bash
     python3 -m http.server 8080
     ```
4. Open your browser and navigate to:
   [http://localhost:8080](http://localhost:8080)

---

### Option C: Using VS Code Live Server Extension
If you use **VS Code**:
1. Open the copied `Taxation` folder in VS Code (`File > Open Folder`).
2. Install the extension called **Live Server** (by Ritwick Dey) from the Extensions Marketplace.
3. Click the **Go Live** button at the bottom-right status bar of VS Code.
4. It will automatically launch your default browser and open:
   [http://127.0.0.1:5500/index.html](http://127.0.0.1:5500/index.html)

---

## Mock Login Credentials
To bypass the **ProSeries Secure Login screen** on your dashboard view:
- **User ID/Email:** Enter any email address (e.g., `admin@tax.help` or `shiva@tax.help`)
- **Password:** Enter any password containing 4 or more characters (e.g., `1234` or `admin`).
