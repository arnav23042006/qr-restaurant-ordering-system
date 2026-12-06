# 🍔 Serverless QR Restaurant Ordering System (Excel + Telegram)

A **100% free, serverless QR-based restaurant ordering system** hosted on GitHub Pages. Customers scan a table-specific QR code, view real-time menu prices managed via **Google Sheets / Excel**, and place orders that arrive instantly at the counter via **Telegram**—complete with item frequencies and **End-of-Day (EOD) stock verification**.

---

## ✨ Key Features

- 📱 **Table-Specific QR Codes:** Every table uses the same app link with `?table=1`, `?table=2`, etc.
- 📊 **Live Menu & Rate Updates via Excel/Google Sheets:** Change an item's price or availability (`YES`/`NO`) in your spreadsheet, and every customer's mobile menu updates immediately.
- 📞 **Customer Phone Number Capture:** Requires the customer's phone number before placing an order.
- 🔢 **Item Frequency Tracking:** Groups items by frequency (`[ ×3 ]`) per order and tracks cumulative orders per table.
- 📦 **1-Click End-of-Day (EOD) Stock Verification:** At closing time, the counter clicks one button (`?counter=true`) to receive a **single combined Telegram report** showing total orders across all tables and total quantities sold for every menu item.
- 🔒 **100% Secure on Public GitHub:** Your Telegram Bot Token stays hidden inside your private Google Sheet script—never exposed in public frontend code.

---

## 🚀 Quick Setup Guide (Use This Repo for Your Restaurant in 5 Mins)

### Step 1: Fork & Enable GitHub Pages
1. Click the **Fork** button at the top-right of this repository.
2. In your forked repository, go to **Settings** $\rightarrow$ **Pages**.
3. Under **Branch**, select `main` and click **Save**.
4. Your live menu link will be ready at: `https://YOUR-USERNAME.github.io/REPO-NAME/`

---

### Step 2: Create Your Telegram Bot
1. Open Telegram and message **[@BotFather](https://t.me/BotFather)** with `/newbot`.
2. Copy the **Bot Token** given to you.
3. Create a Telegram Group for your restaurant counter, add your new Bot to it, and send a test message.
4. Visit `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates` in your browser and copy your group's **`chat.id`** (including the `-` sign).

---

### Step 3: Set Up Your Google Sheet (Live Menu & Order Tracker)
1. Create a new spreadsheet at [sheets.google.com](https://sheets.google.com).
2. Create two tabs at the bottom named **`Menu`** and **`Orders`** (exact spelling).
3. In the **`Menu`** tab, add these columns in Row 1 and fill in your menu starting from Row 2:

| ID | Item Name | Category | Rate | Available |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Classic Burger | Mains | 150 | YES |
| 2 | Margherita Pizza | Mains | 250 | YES |
| 3 | Crispy Fries | Sides | 90 | YES |
| 4 | Cold Coffee | Drinks | 110 | YES |

4. Click **Extensions** $\rightarrow$ **Apps Script**.
5. Copy the entire code from **`google-apps-script.js`** in this repository and paste it into the Apps Script editor.
6. Replace `YOUR_BOT_TOKEN_HERE` and `YOUR_CHAT_ID_HERE` at the top of that script with your Telegram details.
7. Click **Deploy** $\rightarrow$ **New deployment** $\rightarrow$ Select type: **Web app**.
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
8. Click **Deploy** and copy the **Web App URL**.

---

### Step 4: Update `config.js` in Your GitHub Repo
Open **`config.js`** in your GitHub repository, click the Pencil icon ✏️ to edit, and update your details:

```javascript
const CONFIG = {
  RESTAURANT_NAME: "🍕 My Restaurant Name",
  TAGLINE: "Scan • Select • Instant Counter Order",
  CURRENCY: "₹",
  GOOGLE_SCRIPT_URL: "PASTE_YOUR_GOOGLE_WEB_APP_URL_HERE",
  COUNTER_PIN: "1234"
};
```
Commit your changes!

---

## 🖨️ Generating Table QR Codes & Counter Link

Use any free QR code generator (like [qr-code-generator.com](https://www.qr-code-generator.com/)) to create QR codes for your tables:

- **Table 1 QR Code:** `https://YOUR-USERNAME.github.io/REPO-NAME/?table=1`
- **Table 2 QR Code:** `https://YOUR-USERNAME.github.io/REPO-NAME/?table=2`
- **Table 3 QR Code:** `https://YOUR-USERNAME.github.io/REPO-NAME/?table=3`

### 🖥️ Counter End-of-Day (EOD) Dashboard Link:
Bookmark this link on the Counter PC or Owner's Phone to trigger the End-of-Day Combined Stock Report:
- **Counter Link:** `https://YOUR-USERNAME.github.io/REPO-NAME/?counter=true`
*(Default Admin PIN is `1234`, which you can change inside `config.js`)*.

---

## 📄 License
Free and open-source under the MIT License. Feel free to fork, modify, and use for any restaurant or cafe!
