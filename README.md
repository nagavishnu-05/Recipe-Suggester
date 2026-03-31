# 🍳 Recipe Suggester

A full-stack web application that allows users to discover, search, save, and add their own favorite recipes. Built with a clean and responsive user interface using Tailwind CSS and powered by a PHP/MySQL back-end.

![Dashboard Preview](https://images.unsplash.com/photo-1556910103-1c02745a872f?auto=format&fit=crop&w=1200&q=80) <!-- Optional: Replace with a real screenshot of your app later -->

## ✨ Features
- **User Authentication:** Secure registration and login system with password hashing.
- **Recipe Dashboard:** View a curated collection of favorite and popular recipes in a modal view.
- **Search Functionality:** Search through the database dynamically without refreshing the page.
- **Save Favorites:** Logged-in users can save their favorite recipes to their personal collection.
- **Add Your Own:** A dedicated form to submit and store new text-based recipes directly to the central database.
- **Responsive UI:** Modern, clean design using Tailwind CSS and Lucide icons.

## 🛠️ Technology Stack
- **Frontend:** HTML5, Tailwind CSS (via CDN), Vanilla JavaScript, Lucide Icons
- **Backend:** PHP (Vanilla)
- **Database:** MySQL
- **Environment:** XAMPP (Apache & MariaDB/MySQL)

## 🚀 Getting Started Locally

### Prerequisites
Make sure you have [XAMPP](https://www.apachefriends.org/index.html) installed on your machine to run the Apache and MySQL servers.

### Installation
1. **Clone the repository**
   Clone this project into your XAMPP `htdocs` directory:
   ```bash
   cd C:\xampp\htdocs
   git clone https://github.com/YourUsername/Recipe-Suggester.git DBMS
   ```
2. **Setup the Databases**
   1. Open XAMPP Control Panel and start **Apache** and **MySQL**.
   2. Open [http://localhost/phpmyadmin](http://localhost/phpmyadmin) in your browser.
   3. Locate the `db_setup.sql` file in the root of the project folder.
   4. Copy its contents and run the SQL query in phpMyAdmin to automatically set up the `recipe_suggester` and `recipe_db` databases along with their required tables.

3. **Run the App**
   Open your browser and navigate to:
   ```
   http://localhost/DBMS
   ```

## 📂 Project Structure
- `login.php` / `register.php` - Handles user authentication via the `recipe_suggester` DB.
- `dashboard.html` / `add_recipe.html` / `search.html` / `favorites.html` - Core UI pages.
- `db_setup.sql` - Database schema and table creation scripts.
- `store_recipes.php` / `get_recipes.php` - API endpoints to interact with the `recipe_db` DB.
- `save_favorite.php` / `get_favorites.php` / `remove_favorite.php` - Manages user favorites.
- `.gitignore` - Standard ignores for potential Node modules / OS files.

---

> **Note:** This project connects to two separate MySQL databases by design (`recipe_suggester` for users, and `recipe_db` for recipes/favorites). Ensure both are created successfully using the provided setup block.
