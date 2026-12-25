
// ============================================================
// products.js | DXN Bangladesh Price List
// Sorted by MRP: Low Price to High Price
// ============================================================

const CONFIG = {
  whatsappNumber: "8801567884423",
  shopName: "Grow With CA Team",
  currency: "৳",
  deliveryAreas: [
    { id: "dhaka", label: "ঢাকার মধ্যে", charge: 70 },
    { id: "outside-dhaka", label: "ঢাকার বাইরে", charge: 120 },
  ],
};

const products = [
  { id: 32, code: "PC106", category: "Personal Care", name: "DXN Aloe Vera Bathing Bar", desc: "", mrp: 210, image: "images/PC106.jpg" },
  { id: 34, code: "PC109", category: "Personal Care", name: "Neem Bathing Bar", desc: "", mrp: 210, image: "images/PC109.jpg" },
  { id: 46, code: "SC100", category: "Skin Care", name: "DXN Neem Facewash", desc: "", mrp: 230, image: "images/SC100.jpg" },
  { id: 45, code: "SC099", category: "Skin Care", name: "DXN Papaya Facial Scrub", desc: "", mrp: 280, image: "images/SC099.jpg" },
  { id: 50, code: "SC109", category: "Skin Care", name: "DXN Apricot Facial Scrub", desc: "", mrp: 280, image: "images/SC109.jpg" },
  { id: 47, code: "SC234", category: "Skin Care", name: "DXN Hair Pack", desc: "", mrp: 290, image: "images/SC234.jpg" },
  { id: 49, code: "SC233", category: "Skin Care", name: "DXN Skin Lotion 100 ml", desc: "", mrp: 295, image: "images/SC233.jpg" },
  { id: 20, code: "FB460", category: "Food & Beverage", name: "DXN Masala Tea", desc: "", mrp: 300, image: "images/FB460.jpg" },
  { id: 10, code: "FB310", category: "Food & Beverage", name: "DXN Zhi Yobite 30 g", desc: "", mrp: 840, image: "images/FB310.jpg" },
  { id: 11, code: "FB311", category: "Food & Beverage", name: "DXN Lina Yobite 30 g", desc: "", mrp: 840, image: "images/FB311.jpg" },
  { id: 8, code: "FB570", category: "Food & Beverage", name: "DXN Lamonzhi", desc: "", mrp: 895, image: "images/FB570.jpg" },
  { id: 31, code: "PC046", category: "Personal Care", name: "DXN Ganozhi Soap", desc: "", mrp: 470, image: "images/PC046.jpg" },
  { id: 19, code: "FB458", category: "Food & Beverage", name: "DXN Reishi Gano Tea", desc: "", mrp: 545, image: "images/FB458.jpg" },
  { id: 48, code: "SC232", category: "Skin Care", name: "DXN Body Scrub", desc: "", mrp: 540, image: "images/SC232.jpg" },
  { id: 38, code: "PC019", category: "Personal Care", name: "DXN Ganozhi Toothpaste 75g", desc: "", mrp: 640, image: "images/PC019.jpg" },
  { id: 41, code: "PC094", category: "Personal Care", name: "DXN Hair Oil 100G", desc: "", mrp: 710, image: "images/PC094.jpg" },
  { id: 39, code: "PC047", category: "Personal Care", name: "DXN Ganozhi Plus Toothpaste 150g", desc: "", mrp: 840, image: "images/PC047.jpg" },
  { id: 40, code: "PC063", category: "Personal Care", name: "DXN Ganozhi Plus Toothpaste 75g", desc: "", mrp: 565, image: "images/PC063.jpg" },
  { id: 30, code: "PC015", category: "Personal Care", name: "DXN Talcum Powder", desc: "", mrp: 1430, image: "images/PC015.jpg" },
  { id: 37, code: "PC006", category: "Personal Care", name: "DXN Ganozhi Toothpaste 150g", desc: "", mrp: 1000, image: "images/PC006.jpg" },
  { id: 86, code: "PC0007", category: "Personal Care", name: "DXN Shampoo", desc: "", mrp: 440, image: "images/PC0007.jpg" },
  
  { id: 51, code: "HP015", category: "Home Care", name: "DXN Vegi Cleen", desc: "", mrp: 1060, image: "images/HP015.jpg" },
  { id: 12, code: "FB522", category: "Food & Beverage", name: "DXN Lingzhi Black Coffee", desc: "", mrp: 1190, image: "images/FB522.jpg" },
  { id: 25, code: "FB300", category: "Food & Beverage", name: "DXN Spirudle", desc: "", mrp: 1225, image: "images/FB300.jpg" },
  { id: 27, code: "FB318", category: "Food & Beverage", name: "DXN Oocha Noodle", desc: "", mrp: 1225, image: "images/FB318.jpg" },
  { id: 42, code: "SC020", category: "Skin Care", name: "DXN Aloe V Cleansing Gel", desc: "", mrp: 1310, image: "images/SC020.jpg" },
  { id: 44, code: "SC032", category: "Skin Care", name: "DXN Aloe V Facial Scrub", desc: "", mrp: 1400, image: "images/SC032.jpg" },
  { id: 43, code: "SC024", category: "Skin Care", name: "DXN Aloe V Hand & Body Lotion", desc: "", mrp: 1530, image: "images/SC024.jpg" },
  { id: 23, code: "FB237", category: "Food & Beverage", name: "DXN Apple Fermented Jam", desc: "", mrp: 1555, image: "images/FB237.jpg" },
  { id: 4, code: "HF236", category: "Health Food", name: "DXN Lion's Mane Powder 30 g", desc: "", mrp: 1680, image: "images/HF236.jpg" },
  { id: 6, code: "FB723", category: "Food & Beverage", name: "DXN Spirulina Cereal Premix", desc: "", mrp: 1885, image: "images/FB723.jpg" },
  { id: 29, code: "FB357", category: "Food & Beverage", name: "DXN Oocha Noodle (T Y F)", desc: "", mrp: 1915, image: "images/FB357.jpg" },
  { id: 26, code: "FB315", category: "Food & Beverage", name: "DXN Lion's Mane Lemon Matcha", desc: "", mrp: 2020, image: "images/FB315.jpg" },
  { id: 7, code: "FB724", category: "Food & Beverage", name: "DXN Cordyceps Cereal Premix", desc: "", mrp: 2150, image: "images/FB724.jpg" },
  { id: 17, code: "FB127", category: "Food & Beverage", name: "DXN Eu Café", desc: "", mrp: 2140, image: "images/FB127.jpg" },
  { id: 16, code: "FB066", category: "Food & Beverage", name: "DXN Lingzhi Coffee 3 in 1 Lite", desc: "", mrp: 2370, image: "images/FB066.jpg" },
  { id: 18, code: "FB128", category: "Food & Beverage", name: "DXN Vita Café", desc: "", mrp: 2460, image: "images/FB128.jpg" },
  { id: 13, code: "FB523", category: "Food & Beverage", name: "DXN Lingzhi Coffee 3 in 1", desc: "", mrp: 2460, image: "images/FB523.jpg" },
  { id: 5, code: "FB098", category: "Food & Beverage", name: "DXN White Coffee Zino", desc: "", mrp: 2550, image: "images/FB098.jpg" },
  { id: 15, code: "FB525", category: "Food & Beverage", name: "DXN Cocozhi", desc: "", mrp: 2695, image: "images/FB525.jpg" },
  { id: 24, code: "FB250", category: "Food & Beverage", name: "DXN Lion's Mane Oocha", desc: "", mrp: 2810, image: "images/FB250.jpg" },
  { id: 22, code: "FB215", category: "Food & Beverage", name: "DXN Lion's Mane Coffee", desc: "", mrp: 2840, image: "images/FB215.jpg" },
  { id: 14, code: "FB524", category: "Food & Beverage", name: "DXN Cordyceps Coffee", desc: "", mrp: 2330, image: "images/FB524.jpg" },
  { id: 2, code: "HF344", category: "Health Food", name: "DXN GL Powder 80 g", desc: "", mrp: 3060, image: "images/HF344.jpg" },
  { id: 3, code: "HF235", category: "Health Food", name: "DXN Cordyceps Powder 30 g", desc: "", mrp: 3275, image: "images/HF235.jpg" },
  { id: 28, code: "FB345", category: "Food & Beverage", name: "DXN Goji Berries", desc: "", mrp: 4115, image: "images/FB345.jpg" },
  { id: 1, code: "HF345", category: "Health Food", name: "DXN RG Powder 50 g", desc: "", mrp: 4145, image: "images/HF345.jpg" },

  // HEALTH FOOD
  { id: 53, code: "HF093", category: "Health Food", name: "DXN Reishilium Powder 70g", desc: "", mrp: 12096, image: "images/HF093.jpg" },
  { id: 54, code: "HF031", category: "Health Food", name: "DXN Spirulina Tablet 120's", desc: "", mrp: 3264, image: "images/HF031.jpg" },
  { id: 55, code: "HF038", category: "Health Food", name: "DXN Spirulina Tablet 500's", desc: "", mrp: 11680, image: "images/HF038.jpg" },
  { id: 57, code: "HF104", category: "Health Food", name: "DXN Mengkudu Capsule 90's", desc: "", mrp: 4000, image: "images/HF104.jpg" },

  // FOOD & BEVERAGE
  { id: 58, code: "FB007", category: "Food & Beverage", name: "DXN Morinzhi", desc: "", mrp: 2600, image: "images/FB007.jpg" },

  // PERSONAL CARE
  { id: 60, code: "PC007", category: "Personal Care", name: "DXN Gano Massage Oil", desc: "", mrp: 1410, image: "images/PC007.png" },
  { id: 62, code: "PC036", category: "Personal Care", name: "DXN Ganozhi Soap (Malaysian)", desc: "", mrp: 585.6, image: "images/PC046.jpg" },
  { id: 63, code: "PC004", category: "Personal Care", name: "DXN Ganozhi Shampoo", desc: "", mrp: 1945.6, image: "images/PC004.jpg" },
  { id: 72, code: "PC014", category: "Personal Care", name: "DXN Tea Tree Cream", desc: "", mrp: 950, image: "images/PC014.jpg" },

  // BEAUTY & SKIN CARE
  { id: 73, code: "SC014", category: "Skin Care", name: "DXN Ganozhi Lipstick", desc: "", mrp: 2659.2, image: "images/SC014.jpg" },
  { id: 78, code: "SC009", category: "Skin Care", name: "DXN Ganozhi Toner", desc: "", mrp: 7200, image: "images/SC009.jpg" },
  { id: 79, code: "SC010", category: "Skin Care", name: "DXN Ganozhi Moisturizing Micro Emulsion", desc: "", mrp: 10528, image: "images/SC010.jpg" },
  { id: 81, code: "SC020", category: "Skin Care", name: "DXN Aloe V Cleansing Gel", desc: "", mrp: 1238.4, image: "images/SC020.jpg" },
  { id: 84, code: "SC023", category: "Skin Care", name: "DXN Aloe V Nutricare Cream", desc: "", mrp: 1763.2, image: "images/SC023.jpg" },
  { id: 85, code: "SC026", category: "Skin Care", name: "DXN Ganozhi E Deep Cleansing Cream", desc: "", mrp: 5760, image: "images/SC026.jpg" },



];

// Sort products by MRP: Low to High
products.sort((a, b) => a.mrp - b.mrp);

// Optional: High to Low
// products.sort((a, b) => b.mrp - a.mrp);
