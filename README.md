# Golden Crust Bakery - Management System

A bakery management app built with React, Vite and React Router. Data is stored in the browser (localStorage), so no database or server is needed.

## Requirements

- Node.js 18 or newer (check with `node -v`)
- npm (installed with Node.js)

## How to run

1. Open a terminal in the project folder (the one containing `package.json`).
2. Install the dependencies (only needed the first time):

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the address shown in the terminal, usually:

   ```
   http://localhost:5173
   ```

5. Sign in with a demo account. The password for all of them is `bakery123`:
   - `admin` - full access
   - `manager` - everything except Settings
   - `cashier` - Dashboard, Sales / POS, Customers
   - `inventory` - Dashboard, Products, Inventory, Production, Suppliers

## Build for publishing

To create the production files (written to the `dist/` folder):

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Notes

- The `vite.config.js` file sets `base: './'`, so the built site works when it is served from a sub-folder.
- Some modules (Products, Sales / POS, Inventory, Production, Customers, Suppliers, Expenses, Employees, Reports, Settings) are currently placeholders. Their routes and permissions already work; the full screens are still to be built.
- To reset all sample data, clear the site's localStorage in your browser's developer tools and reload.