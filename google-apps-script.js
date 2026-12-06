// ============================================================================
// 📋 COPY & PASTE THIS ENTIRE FILE INTO YOUR GOOGLE SHEET APPS SCRIPT
// (Inside Google Sheets: Extensions -> Apps Script)
// ============================================================================

// 1. ENTER YOUR TELEGRAM CREDENTIALS HERE (Kept 100% Private inside Google!)
const TELEGRAM_BOT_TOKEN = "YOUR_BOT_TOKEN_HERE";
const TELEGRAM_CHAT_ID = "YOUR_CHAT_ID_HERE";
const CURRENCY_SYMBOL = "₹";

// 2. SENDS LIVE MENU & RATES TO CUSTOMER'S MOBILE
function doGet(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Menu");
  const rows = sheet.getDataRange().getValues();
  const menu = [];

  for (let i = 1; i < rows.length; i++) {
    if (rows[i][1] && String(rows[i][4]).trim().toUpperCase() === "YES") {
      menu.push({
        id: rows[i][0],
        name: rows[i][1],
        category: rows[i][2],
        price: Number(rows[i][3])
      });
    }
  }
  return ContentService.createTextOutput(JSON.stringify(menu))
    .setMimeType(ContentService.MimeType.JSON);
}

// 3. HANDLES INCOMING ORDERS & END-OF-DAY (EOD) STOCK REPORTS
function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const orderSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Orders");

  // ------------------------------------------------------------------------
  // ACTION A: NEW CUSTOMER ORDER
  // ------------------------------------------------------------------------
  if (data.action === "placeOrder") {
    // 1. Save to 'Orders' Sheet for End-of-Day Stock Verification
    orderSheet.appendRow([
      new Date().toLocaleString(),
      data.table,
      data.phone,
      JSON.stringify(data.itemFrequencies),
      data.orderTotal
    ]);

    // 2. Format Order & Cumulative Table Summary for Telegram
    let orderLines = "";
    for (let itemName in data.itemFrequencies) {
      let itemObj = data.itemDetails[itemName];
      orderLines += `• ${itemName}  *[ ×${itemObj.qty} ]*  — ${CURRENCY_SYMBOL}${itemObj.subtotal.toFixed(2)}\n`;
    }

    let sessionLines = "";
    for (let itemName in data.sessionFrequencies) {
      sessionLines += `• ${itemName}: *${data.sessionFrequencies[itemName]}*\n`;
    }

    const msg = 
`🔔 *NEW ORDER RECEIVED*
📍 *TABLE NUMBER:* ${data.table}
📞 *CUSTOMER PHONE:* \`${data.phone}\`
🕒 *Time:* ${data.time}
------------------------
📋 *ITEMS ORDERED (WITH FREQUENCIES):*
${orderLines}------------------------
📦 *Items in this Order:* ${data.totalQty}
💰 *Order Total:* ${CURRENCY_SYMBOL}${ Number(data.orderTotal).toFixed(2) }

📊 *TABLE ${data.table} CUMULATIVE SUMMARY:*
🔢 *Total Orders Placed by Table ${data.table}:* ${data.sessionOrderCount}
${sessionLines}💵 *Table Cumulative Bill:* ${CURRENCY_SYMBOL}${ Number(data.sessionGrandTotal).toFixed(2) }`;

    sendTelegramMessage(msg);

    return ContentService.createTextOutput(JSON.stringify({ status: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  // ------------------------------------------------------------------------
  // ACTION B: END-OF-DAY (EOD) COMBINED STOCK VERIFICATION REPORT
  // ------------------------------------------------------------------------
  if (data.action === "sendEOD") {
    const rows = orderSheet.getDataRange().getValues();
    if (rows.length === 0 || !rows[0][0]) {
      return ContentService.createTextOutput(JSON.stringify({ status: "empty" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    let totalOrders = 0;
    let totalRevenue = 0;
    let tableCounts = {};
    let combinedFrequencies = {};

    for (let i = 0; i < rows.length; i++) {
      if (!rows[i][1]) continue;
      totalOrders++;
      const table = rows[i][1];
      const itemsObj = JSON.parse(rows[i][3]);
      const orderTotal = Number(rows[i][4]);

      totalRevenue += orderTotal;
      tableCounts[table] = (tableCounts[table] || 0) + 1;

      for (let itemName in itemsObj) {
        combinedFrequencies[itemName] = (combinedFrequencies[itemName] || 0) + itemsObj[itemName];
      }
    }

    let tableLines = "";
    for (let tbl in tableCounts) {
      tableLines += `• Table ${tbl}: *${tableCounts[tbl]} orders*\n`;
    }

    let stockLines = "";
    for (let item in combinedFrequencies) {
      stockLines += `• ${item}:  *[ ${combinedFrequencies[item]} ]*\n`;
    }

    const eodMsg = 
`📊 *END-OF-DAY STOCK & ORDER REPORT*
📅 *Date:* ${new Date().toLocaleDateString()}
================================
🔢 *TOTAL ORDERS PLACED TODAY:* ${totalOrders} Orders

🪑 *ORDERS BY TABLE:*
${tableLines}
📦 *COMBINED ITEM FREQUENCIES (STOCK VERIFICATION):*
${stockLines}================================
💵 *TOTAL DAY REVENUE:* ${CURRENCY_SYMBOL}${totalRevenue.toFixed(2)}`;

    sendTelegramMessage(eodMsg);

    if (data.resetAfter) {
      orderSheet.clearContents();
    }

    return ContentService.createTextOutput(JSON.stringify({ status: "sent", totalOrders }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// 4. HELPER FUNCTION TO SEND MESSAGES TO TELEGRAM
function sendTelegramMessage(text) {
  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
  UrlFetchApp.fetch(url, {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text: text,
      parse_mode: "Markdown"
    })
  });
}
