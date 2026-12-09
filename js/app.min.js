/* ============================================
   KHAFAYEF CAFETERIA - Main JavaScript
   Online Ordering System & Interactions
   ============================================ */

// ===== MENU DATA =====
const menuData = [
  // CHARCOAL GRILLS
  { id: "k296", name: "Mix Chicken Charcoal", desc: "Charcoal Special", price: 48.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k297a", name: "Dynamite Chicken Charcoal (Half)", desc: "Charcoal Special", price: 28.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k297b", name: "Dynamite Chicken Charcoal (Full)", desc: "Charcoal Special", price: 50.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k298a", name: "Khafayef Sp. Chicken Charcoal (Half)", desc: "Charcoal Special", price: 27.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k298b", name: "Khafayef Sp. Chicken Charcoal (Full)", desc: "Charcoal Special", price: 48.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k299a", name: "Chicken Normal Charcoal (Half)", desc: "Charcoal Special", price: 25.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k299b", name: "Chicken Normal Charcoal (Full)", desc: "Charcoal Special", price: 46.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k300a", name: "Peri Peri Chicken Charcoal (Half)", desc: "Charcoal Special", price: 27.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k300b", name: "Peri Peri Chicken Charcoal (Full)", desc: "Charcoal Special", price: 48.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k301a", name: "Pepper Chicken Charcoal (Half)", desc: "Charcoal Special", price: 27.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k301b", name: "Pepper Chicken Charcoal (Full)", desc: "Charcoal Special", price: 48.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k302a", name: "Arabic Chicken Charcoal (Half)", desc: "Charcoal Special", price: 27.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k302b", name: "Arabic Chicken Charcoal (Full)", desc: "Charcoal Special", price: 48.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k303a", name: "Green Chilli Chicken Charcoal (Half)", desc: "Charcoal Special", price: 27.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k303b", name: "Green Chilli Chicken Charcoal (Full)", desc: "Charcoal Special", price: 48.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k304a", name: "Tikka (Chicken)", desc: "Grilled Items", price: 28.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k304b", name: "Tikka (Mutton)", desc: "Grilled Items", price: 30.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k305a", name: "Kebab (Chicken)", desc: "Grilled Items", price: 28.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k305b", name: "Kebab (Mutton)", desc: "Grilled Items", price: 30.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k306", name: "Tikka Yoghurt", desc: "Grilled Items", price: 28.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k307", name: "Shish Tawook", desc: "Grilled Items", price: 30.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k308", name: "Mini Mix Grill", desc: "Grilled Items", price: 30.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k309", name: "Chicken Wings", desc: "Grilled Items", price: 26.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k310", name: "Kash Kash Kebab", desc: "Grilled Items", price: 36.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k311", name: "Lamb Chops", desc: "Grilled Items", price: 42.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k312", name: "Toshka", desc: "Grilled Items", price: 30.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k313", name: "Arayes", desc: "Grilled Items", price: 30.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k314", name: "Fried Chicken", desc: "Grilled Items", price: 24.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k315", name: "Charcoal Quarter", desc: "Grilled Items", price: 16.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k316", name: "Khafayef Platter", desc: "Mutton tikka (3), mutton kebab (3), lamb chops (3), arayes, shish tawook (4), chicken kebab (4), chicken wings (2), full charcoal chicken", price: 160.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k317", name: "Mix Grill Platter Large", desc: "Mutton tikka (3), mutton kebab (3), lamb chops (3), arayes, shish tawook (3), chicken kebab (3), chicken wings (2)", price: 123.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k318", name: "Mix Grill Platter Medium", desc: "Mutton tikka (2), mutton kebab (2), lamb chops (2), arayes, shish tawook (2), chicken kebab (2), chicken wings (2)", price: 82.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k319", name: "Mix Grill Platter Small", desc: "Mutton tikka, mutton kebab, lamb chops, arayes, shish tawook, chicken kebab (1 each), chicken wings (2)", price: 41.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k320", name: "Seabream Grilled Fish", desc: "Fish Grill Corner · Price as per size, please ask", price: null, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k321", name: "Seabass Grilled Fish", desc: "Fish Grill Corner · Price as per size, please ask", price: null, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k322", name: "Grilled Shrimps 10 Pc", desc: "Fish Grill Corner", price: 35.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k323a", name: "Grilled Fillet Hamour (Regular)", desc: "Fish Grill Corner", price: 32.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k323b", name: "Grilled Fillet Hamour (Large)", desc: "Fish Grill Corner", price: 45.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k323pa", name: "Grilled Fillet Hamour Pepper (Regular)", desc: "Fish Grill Corner", price: 35.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k323pb", name: "Grilled Fillet Hamour Pepper (Large)", desc: "Fish Grill Corner", price: 50.00, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k324", name: "Grilled Hamour", desc: "Fish Grill Corner · Price as per size, please ask", price: null, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  { id: "k325", name: "Grilled Sherry", desc: "Fish Grill Corner · Price as per size, please ask", price: null, category: 'grills', icon: 'fas fa-fire', color: '#e74c3c' },
  // MANDI, RICE & BIRIYANI
  { id: "k326a", name: "Lamb Full Mandi (Small)", desc: "Mandi & Madhbi", price: 500.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k326b", name: "Lamb Full Mandi (Medium)", desc: "Mandi & Madhbi", price: 700.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k326c", name: "Lamb Full Mandi (Large)", desc: "Mandi & Madhbi", price: 900.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k326d", name: "Lamb Full Mandi (Extra Large)", desc: "Mandi & Madhbi", price: 1200.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k327a", name: "Chicken Mandi (Quarter)", desc: "Mandi & Madhbi", price: 14.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k327b", name: "Chicken Mandi (Half)", desc: "Mandi & Madhbi", price: 26.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k327c", name: "Chicken Mandi (Full)", desc: "Mandi & Madhbi", price: 48.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k328a", name: "Charcoal Mandi (Half)", desc: "Normal, pepper, green or peri peri", price: 28.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k328b", name: "Charcoal Mandi (Full)", desc: "Normal, pepper, green or peri peri", price: 54.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k329a", name: "Madhbi Chicken w. Mandi Rice (Half)", desc: "Mandi & Madhbi", price: 28.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k329b", name: "Madhbi Chicken w. Mandi Rice (Full)", desc: "Mandi & Madhbi", price: 54.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k330a", name: "Madhbi Chicken w. Fries & Kuboos (Half)", desc: "Mandi & Madhbi", price: 26.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k330b", name: "Madhbi Chicken w. Fries & Kuboos (Full)", desc: "Mandi & Madhbi", price: 48.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k331", name: "Sea Bream w. Mandi Rice", desc: "Mandi & Madhbi", price: 45.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k332", name: "Sea Bass w. Mandi Rice", desc: "Mandi & Madhbi", price: 45.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k333", name: "Hamour w. Mandi Rice", desc: "Mandi & Madhbi", price: 45.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k334", name: "Mutton Mandi", desc: "Mandi & Madhbi", price: 50.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k335", name: "Madhbi Mutton w. Mandi Rice", desc: "Mandi & Madhbi", price: 50.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k336", name: "Madhbi Mutton w. Fries & Kuboos", desc: "Mandi & Madhbi", price: 48.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k337", name: "Grilled Shrimps w. Mandi Rice", desc: "Mandi & Madhbi", price: 45.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k338", name: "Haneeth Shoulder", desc: "Mandi & Madhbi", price: 70.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k339", name: "Plain Mandi Rice", desc: "Mandi & Madhbi", price: 10.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k340a", name: "White Rice (Regular)", desc: "Mandi & Madhbi", price: 7.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k340b", name: "White Rice (Large)", desc: "Mandi & Madhbi", price: 10.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k341a", name: "Bukhari Chicken (Half)", desc: "Bukhari, Madfoon, Zurbian & Mugalgal", price: 28.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k341b", name: "Bukhari Chicken (Full)", desc: "Bukhari, Madfoon, Zurbian & Mugalgal", price: 54.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k342", name: "Bukhari Mutton", desc: "Bukhari, Madfoon, Zurbian & Mugalgal", price: 50.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k343", name: "Bukhari Hamour", desc: "Bukhari, Madfoon, Zurbian & Mugalgal", price: 45.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k344", name: "Bukhari Seabass", desc: "Bukhari, Madfoon, Zurbian & Mugalgal", price: 45.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k345", name: "Madfoon Mutton", desc: "Bukhari, Madfoon, Zurbian & Mugalgal", price: 50.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k346", name: "Zurbian Mutton", desc: "Arabian spicy", price: 55.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k347", name: "Mugalgal Beef", desc: "Bukhari, Madfoon, Zurbian & Mugalgal", price: 55.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k348a", name: "Madfoon Chicken (Half)", desc: "Bukhari, Madfoon, Zurbian & Mugalgal", price: 28.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k348b", name: "Madfoon Chicken (Full)", desc: "Bukhari, Madfoon, Zurbian & Mugalgal", price: 54.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k349a", name: "Zurbian Chicken (Half)", desc: "Arabian spicy", price: 28.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k349b", name: "Zurbian Chicken (Full)", desc: "Arabian spicy", price: 54.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k350a", name: "Mugalgal Chicken (Half)", desc: "Bukhari, Madfoon, Zurbian & Mugalgal", price: 32.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k350b", name: "Mugalgal Chicken (Full)", desc: "Bukhari, Madfoon, Zurbian & Mugalgal", price: 60.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k351", name: "Chicken Dum Biriyani", desc: "Biriyani Special", price: 15.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k352a", name: "Chicken Charcoal Biriyani (Quarter)", desc: "Biriyani Special", price: 16.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k352b", name: "Chicken Charcoal Biriyani (Half)", desc: "Biriyani Special", price: 26.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k352c", name: "Chicken Charcoal Biriyani (Full)", desc: "Biriyani Special", price: 50.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k353", name: "Pallikettu", desc: "Biriyani Special", price: 15.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k354", name: "Beef Dum Biriyani", desc: "Biriyani Special", price: 16.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k355a", name: "Chicken Biriyani Fry (Regular)", desc: "Biriyani Special", price: 14.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k355b", name: "Chicken Biriyani Fry (Large)", desc: "Biriyani Special", price: 25.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k356", name: "Mutton Biriyani", desc: "Biriyani Special", price: 18.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k357", name: "Kebab Biriyani", desc: "Biriyani Special", price: 20.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k358", name: "Chicken Tikka Biriyani", desc: "Biriyani Special", price: 18.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k359", name: "Chicken Wings Biriyani", desc: "Biriyani Special", price: 14.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k360", name: "Grilled Hamour Fillet Biriyani", desc: "Biriyani Special", price: 18.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k361", name: "Prawns Biriyani", desc: "Biriyani Special", price: 20.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k362", name: "King Fish Biriyani", desc: "Biriyani Special", price: 18.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k363", name: "Vegetable Biriyani", desc: "Biriyani Special", price: 13.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k364", name: "Egg Biriyani", desc: "Biriyani Special", price: 12.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k365", name: "Sherry Biriyani", desc: "Biriyani Special", price: 20.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  { id: "k366", name: "Jeera Rice", desc: "Biriyani Special", price: 10.00, category: 'mandi', icon: 'fas fa-bowl-rice', color: '#f39c12' },
  // BROASTED
  { id: "k240", name: "Mini Family Meal", desc: "8 pcs chicken + fries + coleslaw + bun + 1.5 L Pepsi", price: 50.00, category: 'broasted', icon: 'fas fa-drumstick-bite', color: '#e67e22' },
  { id: "k241", name: "Family Meal", desc: "10 pcs chicken + fries + coleslaw + bun + 1.5 L Pepsi", price: 60.00, category: 'broasted', icon: 'fas fa-drumstick-bite', color: '#e67e22' },
  { id: "k242", name: "Family Bucket", desc: "15 pcs chicken + fries + coleslaw + bun + 2.5 L Pepsi", price: 80.00, category: 'broasted', icon: 'fas fa-drumstick-bite', color: '#e67e22' },
  { id: "k243", name: "Party Meal", desc: "20 pcs chicken + fries + large coleslaw + 12 buns + 2.5 L Pepsi", price: 98.00, category: 'broasted', icon: 'fas fa-drumstick-bite', color: '#e67e22' },
  { id: "k244", name: "Strips Meal", desc: "3 pcs strips + fries + bun + Pepsi", price: 18.00, category: 'broasted', icon: 'fas fa-drumstick-bite', color: '#e67e22' },
  { id: "k245", name: "Mini Strips Meal", desc: "4 pcs strips + fries + bun + garlic + Pepsi", price: 24.00, category: 'broasted', icon: 'fas fa-drumstick-bite', color: '#e67e22' },
  { id: "k246", name: "Jumbo Strips Meal", desc: "6 pcs strips + fries + bun + garlic + Pepsi", price: 32.00, category: 'broasted', icon: 'fas fa-drumstick-bite', color: '#e67e22' },
  { id: "k247", name: "Strips Family Bucket", desc: "10 pcs strips + fries + bun + garlic + 1.5 L Pepsi", price: 51.00, category: 'broasted', icon: 'fas fa-drumstick-bite', color: '#e67e22' },
  { id: "k248", name: "Party Strips Meal", desc: "15 pcs strips + fries + bun + garlic + 1.5 L Pepsi", price: 65.00, category: 'broasted', icon: 'fas fa-drumstick-bite', color: '#e67e22' },
  { id: "k249", name: "Snack Meal", desc: "2 pcs chicken + fries + 1 bun + Pepsi", price: 15.00, category: 'broasted', icon: 'fas fa-drumstick-bite', color: '#e67e22' },
  { id: "k250", name: "Dinner Meal", desc: "3 pcs chicken + fries + coleslaw + bun + Pepsi", price: 21.00, category: 'broasted', icon: 'fas fa-drumstick-bite', color: '#e67e22' },
  { id: "k251", name: "Jumbo Meal", desc: "5 pcs chicken + fries + coleslaw + bun + Pepsi", price: 30.00, category: 'broasted', icon: 'fas fa-drumstick-bite', color: '#e67e22' },
  // SHAWARMA & SAMOON
  { id: "k25", name: "Zinger Arabic", desc: "Arabic Corner", price: 17.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k26", name: "Shish Tawook Arabic", desc: "Arabic Corner", price: 16.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k27", name: "Tandoori Arabic", desc: "Arabic Corner", price: 16.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k164", name: "Chi. Khafayef Samoon", desc: "Samoon Sandwiches", price: 6.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k165", name: "Rubiyan Samoon", desc: "Samoon Sandwiches", price: 7.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k166", name: "Meat Nashif Samoon", desc: "Samoon Sandwiches", price: 6.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k167", name: "Chi. Nashif Samoon", desc: "Samoon Sandwiches", price: 5.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k168", name: "Mushroom Samoon", desc: "Samoon Sandwiches", price: 6.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k169", name: "Kibda Samoon", desc: "Samoon Sandwiches", price: 6.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k170", name: "Rub Nagar Samoon", desc: "Samoon Sandwiches", price: 7.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k171", name: "Chi. Chilli Samoon", desc: "Samoon Sandwiches", price: 6.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k172", name: "Chi. Lemon Samoon", desc: "Samoon Sandwiches", price: 6.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k173", name: "Kabab Samoon", desc: "Samoon Sandwiches", price: 6.50, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k174", name: "Chi. Mayonnaise Samoon", desc: "Samoon Sandwiches", price: 5.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k175", name: "Hotdog Samoon", desc: "Samoon Sandwiches", price: 5.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k176", name: "Potato Sandwich", desc: "Samoon Sandwiches", price: 3.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k177", name: "Cheese Samoon", desc: "Samoon Sandwiches", price: 2.50, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k178", name: "Omelette Samoon", desc: "Samoon Sandwiches", price: 4.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k179", name: "Boiled Egg Samoon", desc: "Samoon Sandwiches", price: 4.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k218", name: "Shawarma Beef", desc: "Shawarma Corner", price: 8.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k219", name: "Shawarma Chicken", desc: "Shawarma Corner", price: 6.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k220", name: "Shawarma Mexican", desc: "Shawarma Corner", price: 6.50, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k221", name: "Hassan Mathar", desc: "Shawarma Corner", price: 7.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k222", name: "Zinger Mathar", desc: "Shawarma Corner", price: 11.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k223", name: "Beef Mathar", desc: "Shawarma Corner", price: 9.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k224", name: "Falafel Mathar", desc: "Shawarma Corner", price: 6.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k225", name: "Khafayef Mathar", desc: "Shawarma Corner", price: 8.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k226", name: "Ismail Mathar", desc: "Shawarma Corner", price: 8.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k227a", name: "Shawarma Plate (Regular)", desc: "Shawarma Corner", price: 23.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k227b", name: "Shawarma Plate (Large)", desc: "Shawarma Corner", price: 26.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k228", name: "Kabab / Tikka Sandwich", desc: "Shawarma Corner", price: 8.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k229", name: "Shawarma Poratta", desc: "Shawarma Corner", price: 6.50, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k230", name: "Arabic Shawarma", desc: "Shawarma Corner", price: 16.00, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  { id: "k231", name: "Saj Shawarma", desc: "Shawarma Corner", price: 6.50, category: 'shawarma', icon: 'fas fa-hotdog', color: '#e74c3c' },
  // CHINESE, NOODLES & INDOMIE
  { id: "k209a", name: "Classic Indomie (Regular)", desc: "Indomie", price: 10.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k209b", name: "Classic Indomie (Large)", desc: "Indomie", price: 17.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k210a", name: "Zinger Indomie (Regular)", desc: "Indomie", price: 15.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k210b", name: "Zinger Indomie (Large)", desc: "Indomie", price: 25.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k211a", name: "Cheetos Indomie (Regular)", desc: "Indomie", price: 13.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k211b", name: "Cheetos Indomie (Large)", desc: "Indomie", price: 22.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k212a", name: "Chicken Indomie (Regular)", desc: "Indomie", price: 13.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k212b", name: "Chicken Indomie (Large)", desc: "Indomie", price: 22.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k213a", name: "Prawns Indomie (Regular)", desc: "Indomie", price: 16.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k213b", name: "Prawns Indomie (Large)", desc: "Indomie", price: 28.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k214a", name: "Mix Indomie (Regular)", desc: "Indomie", price: 16.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k214b", name: "Mix Indomie (Large)", desc: "Indomie", price: 28.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k215a", name: "Cheese Indomie (Regular)", desc: "Indomie", price: 10.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k215b", name: "Cheese Indomie (Large)", desc: "Indomie", price: 18.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k216a", name: "Hotdog / Veg. Indomie (Regular)", desc: "Indomie", price: 13.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k216b", name: "Hotdog / Veg. Indomie (Large)", desc: "Indomie", price: 21.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k217a", name: "Egg Indomie (Regular)", desc: "Indomie", price: 11.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k217b", name: "Egg Indomie (Large)", desc: "Indomie", price: 21.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k368a", name: "Schezwan Noodles (Veg)", desc: "Noodles & Fried Rice", price: 16.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k368b", name: "Schezwan Noodles (Egg)", desc: "Noodles & Fried Rice", price: 16.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k368c", name: "Schezwan Noodles (Chicken)", desc: "Noodles & Fried Rice", price: 18.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k368d", name: "Schezwan Noodles (Beef)", desc: "Noodles & Fried Rice", price: 18.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k368e", name: "Schezwan Noodles (Mix)", desc: "Noodles & Fried Rice", price: 22.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k369a", name: "Schezwan Fried Rice (Veg)", desc: "Noodles & Fried Rice", price: 16.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k369b", name: "Schezwan Fried Rice (Egg)", desc: "Noodles & Fried Rice", price: 16.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k369c", name: "Schezwan Fried Rice (Chicken)", desc: "Noodles & Fried Rice", price: 18.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k369d", name: "Schezwan Fried Rice (Beef)", desc: "Noodles & Fried Rice", price: 18.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k369e", name: "Schezwan Fried Rice (Mix)", desc: "Noodles & Fried Rice", price: 22.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k370", name: "Chicken Fried Rice", desc: "Noodles & Fried Rice", price: 17.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k371", name: "Beef Fried Rice", desc: "Noodles & Fried Rice", price: 17.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k372", name: "Prawns Fried Rice", desc: "Noodles & Fried Rice", price: 20.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k373", name: "Mixed Fried Rice", desc: "Noodles & Fried Rice", price: 20.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k374", name: "Veg. / Egg Fried Rice", desc: "Noodles & Fried Rice", price: 15.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k375", name: "Veg. / Egg Noodles", desc: "Noodles & Fried Rice", price: 15.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k376", name: "Chicken Noodles", desc: "Noodles & Fried Rice", price: 17.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k377", name: "Beef Noodles", desc: "Noodles & Fried Rice", price: 17.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k378", name: "Prawns Noodles", desc: "Noodles & Fried Rice", price: 20.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k379", name: "Mixed Noodles", desc: "Noodles & Fried Rice", price: 21.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k425", name: "Chicken Lollipop", desc: "Chinese Cuisine", price: 23.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k426", name: "Chicken Chilli", desc: "Chinese Cuisine", price: 21.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k427", name: "Crispy Chicken", desc: "Chinese Cuisine", price: 21.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k428", name: "Garlic Chicken", desc: "Chinese Cuisine", price: 21.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k429", name: "Chicken Manchurian", desc: "Chinese Cuisine", price: 21.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k430", name: "Chicken 65", desc: "Chinese Cuisine", price: 21.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k431", name: "Fish Chilli", desc: "Chinese Cuisine", price: 23.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k432", name: "Fish Manchurian", desc: "Chinese Cuisine", price: 23.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k433", name: "Fish Sweet n Sour", desc: "Chinese Cuisine", price: 23.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k434", name: "Prawns Chilli", desc: "Chinese Cuisine", price: 23.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k435", name: "Shrimps Sweet n Sour", desc: "Chinese Cuisine", price: 23.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k436", name: "Shrimps Hot Chilli Garlic", desc: "Chinese Cuisine", price: 23.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k437", name: "Paneer Chilli", desc: "Chinese Cuisine", price: 20.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k438", name: "Gobi Manchurian", desc: "Chinese Cuisine", price: 18.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  { id: "k439", name: "Vegetable Manchurian", desc: "Chinese Cuisine", price: 17.00, category: 'chinese', icon: 'fas fa-bowl-food', color: '#f39c12' },
  // INDIAN & PASTA
  { id: "k180", name: "Chi. Curry + 2 Poratta", desc: "Poratta Combos", price: 10.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k181", name: "Egg Curry + 2 Poratta", desc: "Poratta Combos", price: 8.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k182", name: "Chana Masala + 2 Poratta", desc: "Poratta Combos", price: 8.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k183", name: "Keema + 2 Poratta", desc: "Poratta Combos", price: 8.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k184", name: "Dal Curry + 2 Poratta", desc: "Poratta Combos", price: 8.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k185", name: "Egg Tomato + 2 Poratta", desc: "Poratta Combos", price: 8.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k380", name: "Chicken Pasta", desc: "Pasta", price: 21.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k381", name: "Seafood Pasta", desc: "Pasta", price: 24.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k382", name: "Carbonara Pasta", desc: "Pasta", price: 22.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k383", name: "Pesto Pasta", desc: "Pasta", price: 23.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k384", name: "Mushroom Pasta", desc: "Pasta", price: 21.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k385", name: "Vegetable Pasta", desc: "Pasta", price: 20.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k386", name: "Mix Sauce Pasta", desc: "Pasta", price: 23.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k387a", name: "Chi. Tikka Masala (Regular)", desc: "Indian Cuisine", price: 17.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k387b", name: "Chi. Tikka Masala (Large)", desc: "Indian Cuisine", price: 23.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k388a", name: "Chicken Masala (Regular)", desc: "Indian Cuisine", price: 13.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k388b", name: "Chicken Masala (Large)", desc: "Indian Cuisine", price: 19.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k389a", name: "Butter Chicken (Regular)", desc: "Indian Cuisine", price: 17.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k389b", name: "Butter Chicken (Large)", desc: "Indian Cuisine", price: 23.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k390a", name: "Kadai Chicken (Regular)", desc: "Indian Cuisine", price: 17.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k390b", name: "Kadai Chicken (Large)", desc: "Indian Cuisine", price: 23.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k391a", name: "Chicken Handi (Regular)", desc: "Indian Cuisine", price: 17.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k391b", name: "Chicken Handi (Large)", desc: "Indian Cuisine", price: 23.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k392a", name: "Chicken Korma (Regular)", desc: "Indian Cuisine", price: 17.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k392b", name: "Chicken Korma (Large)", desc: "Indian Cuisine", price: 23.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k393a", name: "Chicken Chukka (Regular)", desc: "Indian Cuisine", price: 14.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k393b", name: "Chicken Chukka (Large)", desc: "Indian Cuisine", price: 20.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k394a", name: "Liver Pepper Fry (Regular)", desc: "Indian Cuisine", price: 17.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k394b", name: "Liver Pepper Fry (Large)", desc: "Indian Cuisine", price: 23.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k395a", name: "Liver Masala (Regular)", desc: "Indian Cuisine", price: 17.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k395b", name: "Liver Masala (Large)", desc: "Indian Cuisine", price: 23.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k396a", name: "Beef Masala (Regular)", desc: "Indian Cuisine", price: 17.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k396b", name: "Beef Masala (Large)", desc: "Indian Cuisine", price: 23.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k397a", name: "Beef Kadai (Regular)", desc: "Indian Cuisine", price: 17.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k397b", name: "Beef Kadai (Large)", desc: "Indian Cuisine", price: 23.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k399a", name: "Beef Fry (Regular)", desc: "Indian Cuisine", price: 17.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k399b", name: "Beef Fry (Large)", desc: "Indian Cuisine", price: 23.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k400", name: "Mutton Handi", desc: "Indian Cuisine", price: 23.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k401", name: "Mutton Korma", desc: "Indian Cuisine", price: 23.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k402a", name: "Mutton Keema (Regular)", desc: "Indian Cuisine", price: 12.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k402b", name: "Mutton Keema (Large)", desc: "Indian Cuisine", price: 18.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k403", name: "Mutton Kadai", desc: "Indian Cuisine", price: 23.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k404", name: "Mutton Rogan Josh", desc: "Indian Cuisine", price: 24.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k405", name: "Dal Tadka", desc: "Indian Cuisine", price: 12.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k406", name: "Dal Makhani", desc: "Indian Cuisine", price: 12.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k407", name: "Palak Paneer", desc: "Indian Cuisine", price: 15.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k408", name: "Veg Kuruma", desc: "Indian Cuisine", price: 12.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k409", name: "Paneer Butter Masala", desc: "Indian Cuisine", price: 16.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k410", name: "Mix Vegetable", desc: "Indian Cuisine", price: 11.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k411", name: "Dal Palak", desc: "Indian Cuisine", price: 12.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k412", name: "Aloo Jeera", desc: "Indian Cuisine", price: 12.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k413", name: "Dal", desc: "Indian Cuisine", price: 10.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k414", name: "Aloo Palak", desc: "Indian Cuisine", price: 13.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k415", name: "Chana Masala", desc: "Indian Cuisine", price: 11.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k416", name: "Paneer Burji", desc: "Indian Cuisine", price: 16.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k417", name: "Sherry Masala", desc: "Indian Cuisine", price: 22.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k418", name: "Crab Masala", desc: "Indian Cuisine", price: 22.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k419", name: "Fish Malwani", desc: "Indian Cuisine", price: 23.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k420", name: "King Fish Masala", desc: "Indian Cuisine", price: 22.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k421", name: "Prawns Masala", desc: "Indian Cuisine", price: 22.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k422", name: "King Fish Fry", desc: "Indian Cuisine", price: 13.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k423", name: "Egg Masala", desc: "Indian Cuisine", price: 12.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  { id: "k424", name: "Egg Roast", desc: "Indian Cuisine", price: 12.00, category: 'indian', icon: 'fas fa-pepper-hot', color: '#e74c3c' },
  // BURGERS
  { id: "k23", name: "Dipping Burger", desc: "Wraps & Meals", price: 34.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k24", name: "Mini Burger", desc: "Colourful mini burgers platter", price: 36.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k28a", name: "Signature Burger (Chicken)", desc: "Fresh n Grilled Burger", price: 28.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k28b", name: "Signature Burger (Beef)", desc: "Fresh n Grilled Burger", price: 32.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k29", name: "3D Burger", desc: "Fresh n Grilled Burger", price: 18.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k30a", name: "Fresh Cheetos Burger (Chicken)", desc: "Fresh n Grilled Burger", price: 23.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k30b", name: "Fresh Cheetos Burger (Beef)", desc: "Fresh n Grilled Burger", price: 26.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k31a", name: "Fresh Burger (Chicken)", desc: "Fresh n Grilled Burger", price: 21.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k31b", name: "Fresh Burger (Beef)", desc: "Fresh n Grilled Burger", price: 25.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k32a", name: "Fresh Burger Turkey (Chicken)", desc: "Fresh n Grilled Burger", price: 23.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k32b", name: "Fresh Burger Turkey (Beef)", desc: "Fresh n Grilled Burger", price: 25.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k33a", name: "Fresh Ruman Burger (Chicken)", desc: "Fresh n Grilled Burger", price: 23.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k33b", name: "Fresh Ruman Burger (Beef)", desc: "Fresh n Grilled Burger", price: 26.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k34", name: "Grilled Fresh Double Burger", desc: "Fresh n Grilled Burger", price: 27.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k35", name: "Dynamite Chi. Burger", desc: "Fresh n Grilled Burger", price: 19.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k36a", name: "Grilled Burger (Chicken)", desc: "Fresh n Grilled Burger", price: 19.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k36b", name: "Grilled Burger (Beef)", desc: "Fresh n Grilled Burger", price: 21.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k37a", name: "Fresh Burger Mushroom (Chicken)", desc: "Fresh n Grilled Burger", price: 23.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k37b", name: "Fresh Burger Mushroom (Beef)", desc: "Fresh n Grilled Burger", price: 26.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k38a", name: "Smile Burger (Chicken)", desc: "Fresh n Grilled Burger", price: 21.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k38b", name: "Smile Burger (Beef)", desc: "Fresh n Grilled Burger", price: 23.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k39", name: "Expo Burger", desc: "Fresh n Grilled Burger", price: 18.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k40a", name: "Burger (Chicken)", desc: "Burger Sandwich", price: 6.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k40b", name: "Burger (Mutton)", desc: "Burger Sandwich", price: 9.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k41", name: "Khaleej Burger", desc: "Burger Sandwich", price: 12.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k42", name: "Double Burger", desc: "Burger Sandwich", price: 17.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k43", name: "Khafayef Excel Burger", desc: "Burger Sandwich", price: 21.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k44", name: "Zinger Double Burger", desc: "Burger Sandwich", price: 19.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k45", name: "Kids Meal", desc: "Burger, fries, nuggets & juice", price: 14.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k46", name: "Vegetable Burger", desc: "Burger Sandwich", price: 10.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k47", name: "Zinger Burger", desc: "Burger Sandwich", price: 14.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k48", name: "Tandoori Burger", desc: "Burger Sandwich", price: 13.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k49", name: "Mal Mal Mathafi Burger", desc: "Burger Sandwich", price: 16.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k50", name: "Cajun Burger", desc: "Burger Sandwich", price: 13.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k51", name: "Chi. Thighs Burger", desc: "Burger Sandwich", price: 15.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k52", name: "Jumbo Prawns Burger", desc: "Burger Sandwich", price: 13.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k53", name: "Kentucky Burger", desc: "Burger Sandwich", price: 14.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k54", name: "Khafayef Burger", desc: "Burger Sandwich", price: 13.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k55", name: "Zinger Cheetos Burger", desc: "Burger Sandwich", price: 17.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k56", name: "Fillet Burger", desc: "Burger Sandwich", price: 13.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k57", name: "Fish Burger", desc: "Burger Sandwich", price: 14.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k58", name: "Zango Loaded Chicken", desc: "Zing Special", price: 18.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k59", name: "Zing Chicken Pops", desc: "Zing Special", price: 18.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k60", name: "Hotdog Cheese", desc: "Zing Special", price: 13.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k61", name: "Popcorn Cheese", desc: "Zing Special", price: 16.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k62", name: "Zing Chicken Strips 6 Pc", desc: "Zing Special", price: 20.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k63", name: "Spicy Italian Double Zinger", desc: "Spanish & Italian", price: 21.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k64", name: "Spicy Spanish Double Zinger", desc: "Spanish & Italian", price: 21.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k65", name: "Zango Burger", desc: "Spanish & Italian", price: 16.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k66", name: "Italian Burger", desc: "Spanish & Italian", price: 15.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k67", name: "Spanish Burger", desc: "Spanish & Italian", price: 15.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k68", name: "Italian Cheetos Burger", desc: "Spanish & Italian", price: 17.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  { id: "k69", name: "Spanish Cheetos Burger", desc: "Spanish & Italian", price: 17.00, category: 'burgers', icon: 'fas fa-burger', color: '#e74c3c' },
  // WRAPS, SANDWICHES & BREAKFAST
  { id: "k1", name: "Jetour", desc: "Khafayef Special", price: 22.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k2", name: "Lady Killer", desc: "Khafayef Special", price: 20.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k3", name: "Dynamite Wraptor", desc: "Khafayef Special", price: 20.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k4", name: "Cheesy Wraptor", desc: "Khafayef Special", price: 21.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k5", name: "Hubbu Khafayef", desc: "Heart-shaped signature sandwich with fries", price: 22.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k6", name: "Crunchy Wraptor", desc: "Khafayef Special", price: 20.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k7", name: "Kuku Arabic", desc: "Khafayef Special", price: 20.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k9", name: "Kuku Prawns", desc: "Khafayef Special", price: 23.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k11", name: "Kuku Nasar", desc: "Khafayef Special", price: 22.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k12", name: "Infinity Special", desc: "Khafayef Special", price: 22.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k13", name: "Mathafi Wrap", desc: "Wraps & Meals", price: 17.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k14", name: "Twister Wrap", desc: "Wraps & Meals", price: 17.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k15", name: "Spanish Twister", desc: "Wraps & Meals", price: 16.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k16", name: "Max Meal", desc: "Burger meal with fries & drink", price: 30.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k17", name: "Twister Meal", desc: "Twister meal with fries & drink", price: 30.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k18", name: "Zango Kuku", desc: "Wraps & Meals", price: 22.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k19", name: "Supreme Meal", desc: "Sandwich meal with fries & drink", price: 30.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k20", name: "Twist Combo", desc: "Twister combo with fries, corn & drink", price: 32.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k21", name: "Chicken Fantasia", desc: "Wraps & Meals", price: 20.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k22", name: "Chilli Willy Mirch", desc: "Wraps & Meals", price: 20.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k70a", name: "Dynamite Wrap (Chicken)", desc: "Wrap Sandwiches", price: 18.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k70b", name: "Dynamite Wrap (Prawns)", desc: "Wrap Sandwiches", price: 20.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k71", name: "Zinger Cheetos Wrap", desc: "Wrap Sandwiches", price: 18.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k72", name: "Italian Wrap", desc: "Wrap Sandwiches", price: 17.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k73", name: "Chilli Dynamite Wrap", desc: "Wrap Sandwiches", price: 18.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k74", name: "Chi. Tikka Wrap", desc: "Wrap Sandwiches", price: 14.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k75", name: "Cajun Wrap", desc: "Wrap Sandwiches", price: 14.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k76", name: "Jumbo Prawns Wrap", desc: "Wrap Sandwiches", price: 15.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k77", name: "Shawarma Wrap", desc: "Wrap Sandwiches", price: 14.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k78", name: "Egg Wrap", desc: "Wrap Sandwiches", price: 12.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k79", name: "Bahariya Wrap", desc: "Wrap Sandwiches", price: 17.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k80", name: "Chi. Nuggets Wrap", desc: "Wrap Sandwiches", price: 14.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k81", name: "Hotdog Wrap", desc: "Wrap Sandwiches", price: 13.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k82", name: "Veg. / Falafel Wrap", desc: "Wrap Sandwiches", price: 13.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k83", name: "Zango Wrap Roll", desc: "Wrap Sandwiches", price: 16.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k84", name: "Zinger Wrap", desc: "Wrap Sandwiches", price: 15.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k85", name: "Italian Combo", desc: "Combo Sandwiches", price: 16.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k86", name: "Spanish Combo", desc: "Combo Sandwiches", price: 16.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k87", name: "Zango Combo", desc: "Combo Sandwiches", price: 16.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k88", name: "Dynamite Hotdog Cheetos", desc: "Combo Sandwiches", price: 17.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k89", name: "Mal Mal Mathafi Combo", desc: "Combo Sandwiches", price: 16.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k90", name: "Grilled Combo", desc: "Combo Sandwiches", price: 15.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k91", name: "Dynamite Zinger Combo", desc: "Combo Sandwiches", price: 17.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k92", name: "Zinger Combo", desc: "Combo Sandwiches", price: 15.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k93", name: "Zinger Cheetos Combo", desc: "Combo Sandwiches", price: 18.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k94a", name: "Dynamite Combo (Regular)", desc: "Combo Sandwiches", price: 18.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k94b", name: "Dynamite Combo (Large)", desc: "Combo Sandwiches", price: 20.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k95", name: "Matahfi Combo", desc: "Combo Sandwiches", price: 16.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k96", name: "Chicken Fillet Combo", desc: "Combo Sandwiches", price: 13.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k97", name: "Shish Tawook Combo", desc: "Combo Sandwiches", price: 13.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k98", name: "Thighs Combo", desc: "Combo Sandwiches", price: 14.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k99", name: "Barq Wa Raad Combo", desc: "Combo Sandwiches", price: 16.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k100", name: "Zinger Turkey Combo", desc: "Combo Sandwiches", price: 17.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k101", name: "Hotdog Combo", desc: "Combo Sandwiches", price: 13.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k102", name: "Cajun Combo", desc: "Combo Sandwiches", price: 13.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k103", name: "Kabab Combo", desc: "Combo Sandwiches", price: 13.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k104", name: "Tandoori Combo", desc: "Combo Sandwiches", price: 13.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k105", name: "Chi. Nuggets Combo", desc: "Combo Sandwiches", price: 13.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k106", name: "London Poratta", desc: "Poratta Sandwiches", price: 13.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k107a", name: "Zinger Poratta (Regular)", desc: "Poratta Sandwiches", price: 9.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k107b", name: "Zinger Poratta (Large)", desc: "Poratta Sandwiches", price: 13.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k108a", name: "Mathafi Poratta (Regular)", desc: "Poratta Sandwiches", price: 9.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k108b", name: "Mathafi Poratta (Large)", desc: "Poratta Sandwiches", price: 13.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k109", name: "Cheetos Poratta", desc: "Poratta Sandwiches", price: 5.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k110a", name: "Dynamite Chi. Poratta (Regular)", desc: "Poratta Sandwiches", price: 9.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k110b", name: "Dynamite Chi. Poratta (Large)", desc: "Poratta Sandwiches", price: 14.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k111", name: "Chi. Chilli Poratta", desc: "Poratta Sandwiches", price: 6.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k112", name: "Zango Poratta Roll", desc: "Poratta Sandwiches", price: 9.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k113", name: "Shakshuka Poratta", desc: "Poratta Sandwiches", price: 4.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k114", name: "Egg / Omelette Poratta", desc: "Poratta Sandwiches", price: 4.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k115", name: "Oman Chips Poratta", desc: "Poratta Sandwiches", price: 3.50, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k116", name: "Metro Zinger Poratta", desc: "Poratta Sandwiches", price: 9.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k117", name: "PUBG Poratta", desc: "Poratta Sandwiches", price: 9.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k118a", name: "Prawns Francisco (Regular)", desc: "Poratta Sandwiches", price: 9.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k118b", name: "Prawns Francisco (Large)", desc: "Poratta Sandwiches", price: 13.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k119", name: "F3 Poratta", desc: "Poratta Sandwiches", price: 9.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k120", name: "Francisco Poratta", desc: "Poratta Sandwiches", price: 7.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k121", name: "CR7 Poratta", desc: "Poratta Sandwiches", price: 8.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k122", name: "Tikka Poratta", desc: "Poratta Sandwiches", price: 6.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k123", name: "Shawarma Poratta Roll", desc: "Poratta Sandwiches", price: 6.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k124", name: "Fillet Poratta", desc: "Poratta Sandwiches", price: 6.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k125", name: "Shrimps Poratta", desc: "Poratta Sandwiches", price: 7.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k126", name: "Hotdog Poratta", desc: "Poratta Sandwiches", price: 5.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k127", name: "Nutella Poratta", desc: "Poratta Sandwiches", price: 4.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k128", name: "Nuggets Poratta", desc: "Poratta Sandwiches", price: 6.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k129", name: "Zinger Club", desc: "Club Sandwich", price: 17.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k130", name: "Bahariya Club", desc: "Club Sandwich", price: 17.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k131", name: "Zinger Cheetos Club", desc: "Club Sandwich", price: 19.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k132", name: "Chi. / Beef Club", desc: "Club Sandwich", price: 16.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k133", name: "Italian Club", desc: "Club Sandwich", price: 17.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k134", name: "Spanish Club", desc: "Club Sandwich", price: 17.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k135", name: "Mega Club", desc: "Club Sandwich", price: 16.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k136", name: "Vegetable Club", desc: "Club Sandwich", price: 15.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k137", name: "Rolex Club", desc: "Club Sandwich", price: 16.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k138", name: "Emarat Club", desc: "Club Sandwich", price: 16.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k139", name: "Hotdog Club", desc: "Club Sandwich", price: 16.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k140", name: "Falafel Club", desc: "Club Sandwich", price: 14.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k141", name: "Majlis Club", desc: "3 club + combo + 1 Ltr Pepsi", price: 60.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k142", name: "Dubai Museum Club", desc: "1 club + 1 wrap + 1 combo + 2 Pepsi", price: 45.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k143", name: "Khafayef Dish", desc: "Sharing Platters", price: 35.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k144", name: "Family Club", desc: "3 club + 1 Ltr Pepsi", price: 50.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k153", name: "Omelette w. Cheese", desc: "Breakfast Items", price: 5.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k154", name: "Shakshuka Crunchy", desc: "Breakfast Items", price: 6.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k155", name: "Chi. Mushroom Toast", desc: "Breakfast Items", price: 11.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k156", name: "Cheese Jam Butter Toast", desc: "Breakfast Items", price: 5.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k157", name: "Khafayef Sp. Toast", desc: "Breakfast Items", price: 11.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k158", name: "Crunchy Bite", desc: "Breakfast Items", price: 6.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k159", name: "Muska Slice", desc: "Breakfast Items", price: 7.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k160", name: "Creamy Chi. Toast", desc: "Breakfast Items", price: 8.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k161", name: "Egg w. Mushroom", desc: "Breakfast Items", price: 11.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k162", name: "Francisco Spicy", desc: "Breakfast Items", price: 8.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k163", name: "Nutella Bite", desc: "Breakfast Items", price: 6.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k201", name: "Semi Hotdog Cheetos", desc: "Semi Magic", price: 16.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k202", name: "Matahfi Magic", desc: "Semi Magic", price: 15.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k203", name: "Tender Magic", desc: "Semi Magic", price: 15.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k204", name: "Semi Crispy Chicken", desc: "Semi Magic", price: 14.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k205", name: "Semi Rubiyan Cheetos", desc: "Semi Magic", price: 18.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k206", name: "Semi Hotdog Kit", desc: "Semi Magic", price: 13.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k207", name: "Semi Rubiyan Dynamite", desc: "Semi Magic", price: 16.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k208", name: "Semi Crispy Chi. Cheetos", desc: "Semi Magic", price: 17.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k232", name: "Boiled Egg Club", desc: "Diet Sandwiches", price: 13.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k233", name: "Breakfast Diet Meal", desc: "Diet club + fries + small juice", price: 19.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k234", name: "Boiled Egg Brown", desc: "Diet Sandwiches", price: 5.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k235", name: "Shakshuka Brown", desc: "Diet Sandwiches", price: 5.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k236", name: "Egg Diet Breakfast", desc: "Diet Sandwiches", price: 10.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k237", name: "Chicken Breast Sandwich", desc: "Diet Sandwiches", price: 11.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k238", name: "Avocado Egg Toast", desc: "Diet Sandwiches", price: 11.00, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  { id: "k239", name: "Boiled Egg 1 Pc", desc: "Diet Sandwiches", price: 1.50, category: 'wraps', icon: 'fas fa-bread-slice', color: '#e74c3c' },
  // STARTERS, SOUPS & SALADS
  { id: "k8", name: "Mozzarella Stick", desc: "Khafayef Special", price: 18.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k10", name: "Cheetos Mozzarella Stick", desc: "Khafayef Special", price: 25.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k145a", name: "Dynamite Chicken (Regular)", desc: "Dynamite Special", price: 16.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k145b", name: "Dynamite Chicken (Large)", desc: "Dynamite Special", price: 24.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k146", name: "Loaded Fries", desc: "Dynamite Special", price: 18.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k147", name: "Popcorn Cheese w. Cheetos", desc: "Dynamite Special", price: 20.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k148", name: "Dynamite Cheese w. Popcorn", desc: "Dynamite Special", price: 17.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k149a", name: "Dynamite Shrimps (Regular)", desc: "Dynamite Special", price: 22.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k149b", name: "Dynamite Shrimps (Large)", desc: "Dynamite Special", price: 30.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k150", name: "Potato Cheese", desc: "Dynamite Special", price: 14.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k151", name: "Potato Cheese w. Cheetos", desc: "Dynamite Special", price: 18.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k152", name: "Dynamite Samosa", desc: "Dynamite Special", price: 12.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k252a", name: "French Fries (Regular)", desc: "Plate Items", price: 6.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k252b", name: "French Fries (Large)", desc: "Plate Items", price: 12.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k253", name: "Spicy French Fries", desc: "Plate Items", price: 8.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k254a", name: "Potato Rings (Regular)", desc: "Plate Items", price: 9.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k254b", name: "Potato Rings (Large)", desc: "Plate Items", price: 14.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k255a", name: "Onion Rings (Regular)", desc: "Plate Items", price: 8.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k255b", name: "Onion Rings (Large)", desc: "Plate Items", price: 14.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k256a", name: "Potato Wedges (Regular)", desc: "Plate Items", price: 9.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k256b", name: "Potato Wedges (Large)", desc: "Plate Items", price: 14.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k257", name: "Butterfly Prawns", desc: "Plate Items", price: 23.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k258", name: "Hotdog Nashif Plate", desc: "Plate Items", price: 18.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k259a", name: "Chicken Popcorn (Regular)", desc: "Plate Items", price: 9.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k259b", name: "Chicken Popcorn (Large)", desc: "Plate Items", price: 14.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k260", name: "Falafel Plate", desc: "Plate Items", price: 13.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k261a", name: "Spring Roll (Veg)", desc: "Plate Items", price: 14.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k261b", name: "Spring Roll (Chicken)", desc: "Plate Items", price: 16.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k262a", name: "Potato Net (Regular)", desc: "Plate Items", price: 9.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k262b", name: "Potato Net (Large)", desc: "Plate Items", price: 14.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k263", name: "Hotdog Plate", desc: "Plate Items", price: 14.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k264a", name: "Chicken Nuggets (Small)", desc: "Plate Items", price: 12.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k264b", name: "Chicken Nuggets (Medium)", desc: "Plate Items", price: 16.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k264c", name: "Chicken Nuggets (Large)", desc: "Plate Items", price: 21.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k265", name: "Chicken Nashif", desc: "Plate Items", price: 21.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k266", name: "Shrimps Plate", desc: "Plate Items", price: 23.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k267", name: "Bahariya Plate", desc: "Plate Items", price: 23.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k268", name: "Khafayef Plate", desc: "Plate Items", price: 22.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k269", name: "Meat Nashif", desc: "Plate Items", price: 23.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k270", name: "Chicken Chilli Plate", desc: "Plate Items", price: 21.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k271", name: "Shakshuka Plate", desc: "Plate Items", price: 12.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k272", name: "Hot n Sour Soup", desc: "Soups", price: 12.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k273", name: "Prawns Cream Soup", desc: "Soups", price: 16.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k274", name: "Chicken Cream Soup", desc: "Soups", price: 12.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k275", name: "Sweet Corn Soup", desc: "Soups", price: 12.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k276", name: "Veg. Cream Soup", desc: "Soups", price: 12.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k277", name: "Noodles Soup", desc: "Soups", price: 12.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k278", name: "Vegetable Soup", desc: "Soups", price: 12.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k279", name: "Chicken Clear Soup", desc: "Soups", price: 12.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k280", name: "Manchow Soup", desc: "Soups", price: 13.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k281", name: "Seafood Soup", desc: "Soups", price: 16.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k282", name: "Mutton Soup", desc: "Soups", price: 12.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k283", name: "Mushroom Soup", desc: "Soups", price: 13.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k284", name: "Jarjeer Salad", desc: "Salads", price: 8.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k285a", name: "Hummus (Regular)", desc: "Salads", price: 5.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k285b", name: "Hummus (Large)", desc: "Salads", price: 10.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k286a", name: "Coleslaw (Regular)", desc: "Salads", price: 6.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k286b", name: "Coleslaw (Large)", desc: "Salads", price: 12.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k287a", name: "Garlic (Regular)", desc: "Salads", price: 5.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k287b", name: "Garlic (Large)", desc: "Salads", price: 10.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k288", name: "Fattoush", desc: "Salads", price: 13.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k289", name: "Arabic Salad", desc: "Salads", price: 12.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k290", name: "Avocado Salad", desc: "Salads", price: 22.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k291", name: "Tabbouleh Salad", desc: "Salads", price: 13.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k292", name: "Pineapple Salad", desc: "Salads", price: 20.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k293", name: "Khafayef Sp. Salad", desc: "Salads", price: 13.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k294", name: "Green Salad", desc: "Salads", price: 11.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  { id: "k295", name: "Greek Salad", desc: "Salads", price: 12.00, category: 'starters', icon: 'fas fa-plate-wheat', color: '#27ae60' },
  // JUICES & DRINKS
  { id: "k186", name: "Habbath Al Hamra", desc: "Hot Special", price: 6.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k187", name: "Cornflakes", desc: "Hot Special", price: 6.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k188", name: "Sahlab", desc: "Hot Special", price: 6.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k189", name: "Cappuccino", desc: "Hot Special", price: 6.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k190", name: "Oats w. Milk", desc: "Hot Special", price: 6.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k191", name: "Kashmiri Tea", desc: "Hot Special", price: 6.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k192a", name: "Horlicks (Small)", desc: "Hot Special", price: 3.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k192b", name: "Horlicks (Large)", desc: "Hot Special", price: 6.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k193a", name: "Nescafe (Small)", desc: "Hot Special", price: 3.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k193b", name: "Nescafe (Large)", desc: "Hot Special", price: 5.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k194a", name: "Karak Zafran (Small)", desc: "Hot Special", price: 3.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k194b", name: "Karak Zafran (Large)", desc: "Hot Special", price: 5.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k195a", name: "Zatar Tea (Small)", desc: "Hot Special", price: 2.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k195b", name: "Zatar Tea (Medium)", desc: "Hot Special", price: 3.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k195c", name: "Zatar Tea (Large)", desc: "Hot Special", price: 6.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k196a", name: "Hibiscus Tea (Small)", desc: "Hot Special", price: 2.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k196b", name: "Hibiscus Tea (Medium)", desc: "Hot Special", price: 3.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k196c", name: "Hibiscus Tea (Large)", desc: "Hot Special", price: 6.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k197a", name: "Fresh Milk Zafran (Small)", desc: "Hot Special", price: 3.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k197b", name: "Fresh Milk Zafran (Large)", desc: "Hot Special", price: 6.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k198a", name: "Karak Tea (Small)", desc: "Hot Special", price: 1.50, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k198b", name: "Karak Tea (Large)", desc: "Hot Special", price: 3.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k199", name: "Cornflakes Chocolate", desc: "Hot Special", price: 6.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k200", name: "Flask Tea", desc: "Hot Special", price: 30.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k440a", name: "Grape Juice (Small)", desc: "Fresh Juices", price: 8.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k440b", name: "Grape Juice (Medium)", desc: "Fresh Juices", price: 11.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k440c", name: "Grape Juice (Large)", desc: "Fresh Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k441a", name: "Mango Juice (Small)", desc: "Fresh Juices", price: 8.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k441b", name: "Mango Juice (Medium)", desc: "Fresh Juices", price: 11.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k441c", name: "Mango Juice (Large)", desc: "Fresh Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k442a", name: "Avocado Juice (Small)", desc: "Fresh Juices", price: 8.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k442b", name: "Avocado Juice (Medium)", desc: "Fresh Juices", price: 11.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k442c", name: "Avocado Juice (Large)", desc: "Fresh Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k443a", name: "Orange Juice (Small)", desc: "Fresh Juices", price: 8.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k443b", name: "Orange Juice (Medium)", desc: "Fresh Juices", price: 11.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k443c", name: "Orange Juice (Large)", desc: "Fresh Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k444a", name: "Strawberry Juice (Small)", desc: "Fresh Juices", price: 8.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k444b", name: "Strawberry Juice (Medium)", desc: "Fresh Juices", price: 11.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k444c", name: "Strawberry Juice (Large)", desc: "Fresh Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k445a", name: "Chickoo Juice (Small)", desc: "Fresh Juices", price: 8.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k445b", name: "Chickoo Juice (Medium)", desc: "Fresh Juices", price: 11.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k445c", name: "Chickoo Juice (Large)", desc: "Fresh Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k446a", name: "Cocktail Juice (Small)", desc: "Fresh Juices", price: 8.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k446b", name: "Cocktail Juice (Medium)", desc: "Fresh Juices", price: 11.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k446c", name: "Cocktail Juice (Large)", desc: "Fresh Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k447a", name: "Banana Juice (Small)", desc: "Fresh Juices", price: 5.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k447b", name: "Banana Juice (Medium)", desc: "Fresh Juices", price: 7.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k447c", name: "Banana Juice (Large)", desc: "Fresh Juices", price: 10.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k448a", name: "Pineapple Juice (Small)", desc: "Fresh Juices", price: 8.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k448b", name: "Pineapple Juice (Medium)", desc: "Fresh Juices", price: 11.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k448c", name: "Pineapple Juice (Large)", desc: "Fresh Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k449a", name: "Carrot Juice (Small)", desc: "Fresh Juices", price: 8.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k449b", name: "Carrot Juice (Medium)", desc: "Fresh Juices", price: 11.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k449c", name: "Carrot Juice (Large)", desc: "Fresh Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k450a", name: "Tender Coconut (Small)", desc: "Fresh Juices", price: 12.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k450b", name: "Tender Coconut (Large)", desc: "Fresh Juices", price: 14.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k451a", name: "Papaya Juice (Small)", desc: "Fresh Juices", price: 8.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k451b", name: "Papaya Juice (Medium)", desc: "Fresh Juices", price: 11.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k451c", name: "Papaya Juice (Large)", desc: "Fresh Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k452a", name: "Watermelon Juice (Small)", desc: "Fresh Juices", price: 8.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k452b", name: "Watermelon Juice (Medium)", desc: "Fresh Juices", price: 11.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k452c", name: "Watermelon Juice (Large)", desc: "Fresh Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k453a", name: "Kiwi Juice (Small)", desc: "Fresh Juices", price: 9.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k453b", name: "Kiwi Juice (Medium)", desc: "Fresh Juices", price: 11.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k453c", name: "Kiwi Juice (Large)", desc: "Fresh Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k454a", name: "Lemon Mint (Small)", desc: "Fresh Juices", price: 7.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k454b", name: "Lemon Mint (Medium)", desc: "Fresh Juices", price: 9.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k454c", name: "Lemon Mint (Large)", desc: "Fresh Juices", price: 11.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k455a", name: "Fresh Apple Juice (Small)", desc: "Fresh Juices", price: 12.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k455b", name: "Fresh Apple Juice (Large)", desc: "Fresh Juices", price: 15.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k456a", name: "Pomegranate Juice (Small)", desc: "Fresh Juices", price: 8.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k456b", name: "Pomegranate Juice (Medium)", desc: "Fresh Juices", price: 11.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k456c", name: "Pomegranate Juice (Large)", desc: "Fresh Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k457a", name: "Sweet Melon Juice (Small)", desc: "Fresh Juices", price: 8.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k457b", name: "Sweet Melon Juice (Medium)", desc: "Fresh Juices", price: 11.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k457c", name: "Sweet Melon Juice (Large)", desc: "Fresh Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k458a", name: "Guava Juice (Small)", desc: "Fresh Juices", price: 9.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k458b", name: "Guava Juice (Medium)", desc: "Fresh Juices", price: 11.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k458c", name: "Guava Juice (Large)", desc: "Fresh Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k468a", name: "Awar Naas (Small)", desc: "Special Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k468b", name: "Awar Naas (Large)", desc: "Special Juices", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k469", name: "Abu Fahad", desc: "Special Juices", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k470a", name: "Crystal (Small)", desc: "Special Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k470b", name: "Crystal (Large)", desc: "Special Juices", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k471", name: "F3 Special", desc: "Special Juices", price: 15.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k472a", name: "Pistachio Shake (Small)", desc: "Special Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k472b", name: "Pistachio Shake (Large)", desc: "Special Juices", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k473", name: "Defender", desc: "Special Juices", price: 15.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k474", name: "Burj Al Arab", desc: "Special Juices", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k475", name: "Thabakath", desc: "Special Juices", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k476a", name: "Cocktail w. Fruit (Small)", desc: "Special Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k476b", name: "Cocktail w. Fruit (Large)", desc: "Special Juices", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k477a", name: "2026 Special (Small)", desc: "Special Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k477b", name: "2026 Special (Large)", desc: "Special Juices", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k478a", name: "Titanic (Small)", desc: "Special Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k478b", name: "Titanic (Large)", desc: "Special Juices", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k479a", name: "Jaan Special (Small)", desc: "Special Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k479b", name: "Jaan Special (Large)", desc: "Special Juices", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k480a", name: "Abood (Small)", desc: "Special Juices", price: 9.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k480b", name: "Abood (Medium)", desc: "Special Juices", price: 12.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k480c", name: "Abood (Large)", desc: "Special Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k481a", name: "Awar Al Qalb (Small)", desc: "Special Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k481b", name: "Awar Al Qalb (Large)", desc: "Special Juices", price: 15.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k482a", name: "Diyafa Special (Small)", desc: "Special Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k482b", name: "Diyafa Special (Large)", desc: "Special Juices", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k483a", name: "Khafayef Special Juice (Small)", desc: "Special Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k483b", name: "Khafayef Special Juice (Large)", desc: "Special Juices", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k484", name: "Hurry Berry", desc: "Special Juices", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k485a", name: "C4 (Small)", desc: "Special Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k485b", name: "C4 (Large)", desc: "Special Juices", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k486a", name: "Aseer Dubai (Small)", desc: "Special Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k486b", name: "Aseer Dubai (Large)", desc: "Special Juices", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k487a", name: "Anjeer Milkshake (Small)", desc: "Special Juices", price: 14.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k487b", name: "Anjeer Milkshake (Large)", desc: "Special Juices", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k488", name: "Aseer Naas", desc: "Special Juices", price: 15.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k489a", name: "Viagra Special (Small)", desc: "Special Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k489b", name: "Viagra Special (Large)", desc: "Special Juices", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k490", name: "Ferrari Special", desc: "Special Juices", price: 15.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k491a", name: "CR7 Special (Small)", desc: "Special Juices", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k491b", name: "CR7 Special (Large)", desc: "Special Juices", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k492a", name: "Lotus Crush (Small)", desc: "Crushed Milk Items", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k492b", name: "Lotus Crush (Large)", desc: "Crushed Milk Items", price: 15.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k493a", name: "Galaxy Crush (Small)", desc: "Crushed Milk Items", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k493b", name: "Galaxy Crush (Large)", desc: "Crushed Milk Items", price: 15.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k494a", name: "Snickers Crush (Small)", desc: "Crushed Milk Items", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k494b", name: "Snickers Crush (Large)", desc: "Crushed Milk Items", price: 15.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k495a", name: "Nutella Crush (Small)", desc: "Crushed Milk Items", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k495b", name: "Nutella Crush (Large)", desc: "Crushed Milk Items", price: 15.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k496a", name: "Mars Crush (Small)", desc: "Crushed Milk Items", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k496b", name: "Mars Crush (Large)", desc: "Crushed Milk Items", price: 15.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k497a", name: "Ferrero Crush (Small)", desc: "Crushed Milk Items", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k497b", name: "Ferrero Crush (Large)", desc: "Crushed Milk Items", price: 15.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k498a", name: "Oreo Crush (Small)", desc: "Crushed Milk Items", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k498b", name: "Oreo Crush (Large)", desc: "Crushed Milk Items", price: 15.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k499a", name: "KitKat Crush (Small)", desc: "Crushed Milk Items", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k499b", name: "KitKat Crush (Large)", desc: "Crushed Milk Items", price: 15.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k500", name: "Blackberry Mojito", desc: "Mojito Special", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k501", name: "Passion Fruit Mojito", desc: "Mojito Special", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k502", name: "Pineapple Mojito", desc: "Mojito Special", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k503", name: "Blue Sky Mojito", desc: "Mojito Special", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k504", name: "Black Magic Mojito", desc: "Mojito Special", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k505", name: "Strawberry Mojito", desc: "Mojito Special", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k506", name: "Pomegranate Mojito", desc: "Mojito Special", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k507", name: "Lemon Mint Mojito", desc: "Mojito Special", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k508", name: "Watermelon Mojito", desc: "Mojito Special", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k509", name: "Vitamin C", desc: "Soft Drinks", price: 18.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k510", name: "Vimto", desc: "Soft Drinks", price: 14.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k511", name: "Red Bull", desc: "Soft Drinks", price: 22.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k512a", name: "Liver Cure (Small)", desc: "Apple, beetroot & lemon", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k512b", name: "Liver Cure (Large)", desc: "Apple, beetroot & lemon", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k513a", name: "Vitamin Load (Small)", desc: "Mango, orange & pineapple", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k513b", name: "Vitamin Load (Large)", desc: "Mango, orange & pineapple", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k514a", name: "Iron Booster (Small)", desc: "Beetroot, carrot, apple & jerjeer", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k514b", name: "Iron Booster (Large)", desc: "Beetroot, carrot, apple & jerjeer", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k515a", name: "Weight Loss (Small)", desc: "Apple, strawberry & orange", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k515b", name: "Weight Loss (Large)", desc: "Apple, strawberry & orange", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k516a", name: "Dates Milk Shake (Small)", desc: "Healthy Corner", price: 14.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k516b", name: "Dates Milk Shake (Large)", desc: "Healthy Corner", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k517a", name: "Dry Nut Milk Shake (Small)", desc: "Healthy Corner", price: 14.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k517b", name: "Dry Nut Milk Shake (Large)", desc: "Healthy Corner", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k518a", name: "Badam Shake (Small)", desc: "Healthy Corner", price: 14.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k518b", name: "Badam Shake (Large)", desc: "Healthy Corner", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k519a", name: "Milkshakes (Small)", desc: "Chocolate, pista, strawberry or vanilla", price: 9.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k519b", name: "Milkshakes (Medium)", desc: "Chocolate, pista, strawberry or vanilla", price: 12.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k519c", name: "Milkshakes (Large)", desc: "Chocolate, pista, strawberry or vanilla", price: 14.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k520a", name: "Cold Coffee (Small)", desc: "Healthy Corner", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k520b", name: "Cold Coffee (Large)", desc: "Healthy Corner", price: 14.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k521a", name: "Blueberry (Small)", desc: "Berry Items", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k521b", name: "Blueberry (Large)", desc: "Berry Items", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k522a", name: "Redberry (Small)", desc: "Berry Items", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k522b", name: "Redberry (Large)", desc: "Berry Items", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k523a", name: "Mix Berry (Small)", desc: "Berry Items", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k523b", name: "Mix Berry (Large)", desc: "Berry Items", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k528a", name: "Bottle (Juice)", desc: "Healthy Corner", price: 32.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k528b", name: "Bottle (Special)", desc: "Healthy Corner", price: 42.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k538", name: "Roob Mango", desc: "Roob Items", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k539", name: "Roob Ruman", desc: "Roob Items", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k540", name: "Roob Strawberry", desc: "Roob Items", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k540", name: "Roob Passion", desc: "Roob Items", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k541a", name: "Passion Fruit Mango (Small)", desc: "Passion Items", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k541b", name: "Passion Fruit Mango (Large)", desc: "Passion Items", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k542a", name: "Passion Fruit Yoghurt (Small)", desc: "Passion Items", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k542b", name: "Passion Fruit Yoghurt (Large)", desc: "Passion Items", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k543a", name: "Passion Fruit Pineapple (Small)", desc: "Passion Items", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k543b", name: "Passion Fruit Pineapple (Large)", desc: "Passion Items", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k544a", name: "Passion Fruit Orange (Small)", desc: "Passion Items", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k544b", name: "Passion Fruit Orange (Large)", desc: "Passion Items", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k545a", name: "Passion Fruit Pomegranate (Small)", desc: "Passion Items", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k545b", name: "Passion Fruit Pomegranate (Large)", desc: "Passion Items", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k546a", name: "Passion Fruit Peach (Small)", desc: "Passion Items", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k546b", name: "Passion Fruit Peach (Large)", desc: "Passion Items", price: 16.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k547", name: "Polo Passion", desc: "Polo Special", price: 15.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k548", name: "Polo Ruman", desc: "Polo Special", price: 15.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k549a", name: "Polo Watermelon (Small)", desc: "Polo Special", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k549b", name: "Polo Watermelon (Large)", desc: "Polo Special", price: 15.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k550a", name: "Polo Pineapple (Small)", desc: "Polo Special", price: 13.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  { id: "k550b", name: "Polo Pineapple (Large)", desc: "Polo Special", price: 15.00, category: 'beverages', icon: 'fas fa-glass-water-droplet', color: '#f39c12' },
  // DESSERTS & FALOODA
  { id: "k459", name: "Pancake Nutella w. Lotus Mix", desc: "Sweets Corner", price: 20.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k460", name: "Pancake Lotus", desc: "Sweets Corner", price: 20.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k461", name: "Kunafa Pistachio", desc: "Sweets Corner", price: 18.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k462", name: "Pancake Strawberry", desc: "Sweets Corner", price: 24.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k463", name: "Pancake Pistachio", desc: "Sweets Corner", price: 24.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k464", name: "Kunafa Chocolate Mix", desc: "Sweets Corner", price: 18.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k465", name: "Kunafa w. Nutella", desc: "Sweets Corner", price: 16.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k466", name: "Kunafa Normal", desc: "Sweets Corner", price: 14.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k467", name: "Kunafa Special", desc: "Sweets Corner", price: 18.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k524", name: "Pomegranate Cup", desc: "Fruit Cups", price: 18.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k525", name: "Mix Bricks", desc: "Fruit Cups", price: 16.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k526", name: "Mango Cup", desc: "Fruit Cups", price: 16.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k527a", name: "Mix Fruit Plate (Small)", desc: "Fruit Cups", price: 16.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k527b", name: "Mix Fruit Plate (Large)", desc: "Fruit Cups", price: 24.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k529a", name: "Mango Falooda (Small)", desc: "Falooda Corner", price: 13.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k529b", name: "Mango Falooda (Large)", desc: "Falooda Corner", price: 16.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k530a", name: "Strawberry Falooda (Small)", desc: "Falooda Corner", price: 13.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k530b", name: "Strawberry Falooda (Large)", desc: "Falooda Corner", price: 16.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k531a", name: "Avocado Falooda (Small)", desc: "Falooda Corner", price: 13.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k531b", name: "Avocado Falooda (Large)", desc: "Falooda Corner", price: 16.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k532a", name: "Tender Coconut Falooda (Small)", desc: "Falooda Corner", price: 13.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k532b", name: "Tender Coconut Falooda (Large)", desc: "Falooda Corner", price: 16.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k533a", name: "Special Falooda (Small)", desc: "Falooda Corner", price: 13.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k533b", name: "Special Falooda (Large)", desc: "Falooda Corner", price: 16.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k534a", name: "Normal Falooda (Small)", desc: "Falooda Corner", price: 12.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k534b", name: "Normal Falooda (Large)", desc: "Falooda Corner", price: 15.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k535a", name: "Mix Ice Cream (Small)", desc: "Falooda Corner", price: 8.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k535b", name: "Mix Ice Cream (Medium)", desc: "Falooda Corner", price: 11.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k535c", name: "Mix Ice Cream (Large)", desc: "Falooda Corner", price: 13.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k536", name: "Fruit Salad", desc: "Falooda Corner", price: 16.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
  { id: "k537", name: "Fruit Salad w. Ice Cream", desc: "Falooda Corner", price: 17.00, category: 'desserts', icon: 'fas fa-ice-cream', color: '#f39c12' },
];

// ===== APP STATE =====
let cart = [];
let currentCategory = 'all';
let displayCount = 24;
const ITEMS_PER_LOAD = 12;
const VALID_CATEGORIES = ['grills', 'mandi', 'broasted', 'shawarma', 'chinese', 'indian', 'burgers', 'wraps', 'starters', 'beverages', 'desserts'];

// ===== DOM READY =====
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initHeroParticles();
  initCounters();
  initMenuGrid();
  initMenuTabs();
  initMenuSearch();
  initCart();
  initBackToTop();
  initScrollEffects();
  initAOS();
  initHashCategoryFilter();
  initLazyMap();
});

// ===== NAVIGATION =====
function initNavigation() {
  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active nav link based on scroll position
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });

  // Mobile toggle
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close mobile menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
}

// ===== HERO PARTICLES =====
function initHeroParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;

  for (let i = 0; i < 20; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 6 + 's';
    particle.style.animationDuration = (4 + Math.random() * 4) + 's';
    particle.style.width = (2 + Math.random() * 4) + 'px';
    particle.style.height = particle.style.width;
    container.appendChild(particle);
  }
}

// ===== COUNTER ANIMATION =====
function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-count]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'));
        animateCounter(el, target);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(el, target) {
  const duration = 2000;
  const start = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
    const current = Math.floor(eased * target);

    if (target >= 1000) {
      el.textContent = current.toLocaleString();
    } else {
      el.textContent = current;
    }

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

// ===== MENU GRID =====
function initMenuGrid() {
  renderMenuItems();

  const loadMoreBtn = document.getElementById('loadMoreBtn');
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      displayCount += ITEMS_PER_LOAD;
      renderMenuItems();
    });
  }
}

function getFilteredItems() {
  let items = menuData;

  if (currentCategory !== 'all') {
    items = items.filter(item => item.category === currentCategory);
  }

  const searchValue = document.getElementById('menuSearch')?.value?.toLowerCase() || '';
  if (searchValue) {
    items = items.filter(item =>
      item.name.toLowerCase().includes(searchValue) ||
      item.desc.toLowerCase().includes(searchValue) ||
      item.category.toLowerCase().includes(searchValue)
    );
  }

  return items;
}

function renderMenuItems() {
  const grid = document.getElementById('menuGrid');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  if (!grid) return;

  const items = getFilteredItems();
  const visibleItems = items.slice(0, displayCount);

  grid.innerHTML = visibleItems.map((item, index) => `
    <div class="menu-item" style="animation-delay: ${index * 0.03}s" data-category="${item.category}">
      <div class="menu-item-icon" style="background: linear-gradient(135deg, ${item.color}, ${item.color}dd);">
        <i class="${item.icon}"></i>
      </div>
      <div class="menu-item-info">
        <div class="menu-item-name">${escapeHTML(item.name)}</div>
        <div class="menu-item-desc">${escapeHTML(item.desc)}</div>
      </div>
      <div class="menu-item-action">
        <div class="menu-item-price">${item.price == null ? 'Ask for price' : 'AED ' + item.price.toFixed(2)}</div>
        ${item.price == null ? `<a class="menu-add-btn" href="tel:+971507990910" aria-label="Call to ask the price of ${escapeHTML(item.name)}"><i class="fas fa-phone"></i></a>` : `<button class="menu-add-btn add-to-cart-btn"
                data-id="${item.id}"
                data-name="${escapeHTML(item.name)}"
                data-price="${item.price}"
                data-category="${item.category}"
                aria-label="Add ${escapeHTML(item.name)} to cart">
          <i class="fas fa-plus"></i>
        </button>`}
      </div>
    </div>
  `).join('');

  // Show/hide load more
  if (loadMoreBtn) {
    loadMoreBtn.style.display = visibleItems.length < items.length ? 'inline-flex' : 'none';
  }

  // Rebind add-to-cart buttons
  grid.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      addToCart({
        id: btn.dataset.id,
        name: btn.dataset.name,
        price: parseFloat(btn.dataset.price),
        category: btn.dataset.category
      });
    });
  });
}

// ===== MENU TABS =====
function initMenuTabs() {
  const tabs = document.querySelectorAll('.menu-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentCategory = tab.dataset.category;
      displayCount = 24;
      renderMenuItems();
    });
  });
}

// ===== MENU SEARCH =====
function initMenuSearch() {
  const searchInput = document.getElementById('menuSearch');
  if (!searchInput) return;

  let debounceTimer;
  searchInput.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      displayCount = 24;
      renderMenuItems();
    }, 300);
  });
}

// ===== CART SYSTEM =====
function initCart() {
  const cartBtn = document.getElementById('cartBtn');
  const cartClose = document.getElementById('cartClose');
  const cartOverlay = document.getElementById('cartOverlay');
  const checkoutWhatsApp = document.getElementById('checkoutWhatsApp');
  const checkoutCall = document.getElementById('checkoutCall');
  const clearCartBtn = document.getElementById('clearCart');

  cartBtn?.addEventListener('click', openCart);
  cartClose?.addEventListener('click', closeCart);
  cartOverlay?.addEventListener('click', closeCart);
  checkoutWhatsApp?.addEventListener('click', orderViaWhatsApp);
  checkoutCall?.addEventListener('click', orderViaCall);
  clearCartBtn?.addEventListener('click', clearCart);

  // Handle add-to-cart from specials section
  document.querySelectorAll('.special-card .add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      addToCart({
        id: btn.dataset.id,
        name: btn.dataset.name,
        price: parseFloat(btn.dataset.price),
        category: btn.dataset.category
      });
    });
  });

  // Load cart from localStorage
  const savedCart = localStorage.getItem('khafayef_cart');
  if (savedCart) {
    try {
      cart = JSON.parse(savedCart);
      updateCartUI();
    } catch {
      cart = [];
    }
  }
}

function addToCart(item) {
  const existing = cart.find(c => c.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`${item.name} added to cart!`);
  bumpCartCount();
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart();
  updateCartUI();
}

function updateQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
    return;
  }
  saveCart();
  updateCartUI();
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
  showToast('Cart cleared');
}

function saveCart() {
  localStorage.setItem('khafayef_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const cartCount = document.getElementById('cartCount');
  const cartItems = document.getElementById('cartItems');
  const cartEmpty = document.getElementById('cartEmpty');
  const cartFooter = document.getElementById('cartFooter');
  const cartSubtotal = document.getElementById('cartSubtotal');

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  if (cartCount) cartCount.textContent = totalQty;

  if (cart.length === 0) {
    if (cartEmpty) cartEmpty.style.display = 'block';
    if (cartFooter) cartFooter.style.display = 'none';
    // Clear non-empty items
    const existingItems = cartItems?.querySelectorAll('.cart-item');
    existingItems?.forEach(el => el.remove());
  } else {
    if (cartEmpty) cartEmpty.style.display = 'none';
    if (cartFooter) cartFooter.style.display = 'block';
    if (cartSubtotal) cartSubtotal.textContent = `AED ${subtotal.toFixed(2)}`;

    // Render cart items
    const existingItems = cartItems?.querySelectorAll('.cart-item');
    existingItems?.forEach(el => el.remove());

    cart.forEach(item => {
      const el = document.createElement('div');
      el.className = 'cart-item';
      el.innerHTML = `
        <div class="cart-item-info">
          <div class="cart-item-name">${escapeHTML(item.name)}</div>
          <div class="cart-item-cat">${item.category}</div>
        </div>
        <div class="cart-item-qty">
          <button class="qty-btn qty-minus" data-id="${item.id}" aria-label="Decrease quantity">
            <i class="fas fa-minus"></i>
          </button>
          <span class="qty-value">${item.qty}</span>
          <button class="qty-btn qty-plus" data-id="${item.id}" aria-label="Increase quantity">
            <i class="fas fa-plus"></i>
          </button>
        </div>
        <div class="cart-item-price">AED ${(item.price * item.qty).toFixed(2)}</div>
        <button class="cart-item-remove" data-id="${item.id}" aria-label="Remove item">
          <i class="fas fa-trash-alt"></i>
        </button>
      `;

      el.querySelector('.qty-minus').addEventListener('click', () => updateQty(item.id, -1));
      el.querySelector('.qty-plus').addEventListener('click', () => updateQty(item.id, 1));
      el.querySelector('.cart-item-remove').addEventListener('click', () => removeFromCart(item.id));

      cartItems?.insertBefore(el, cartEmpty);
    });
  }
}

function openCart() {
  document.getElementById('cartSidebar')?.classList.add('active');
  document.getElementById('cartOverlay')?.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartSidebar')?.classList.remove('active');
  document.getElementById('cartOverlay')?.classList.remove('active');
  document.body.style.overflow = '';
}

function bumpCartCount() {
  const el = document.getElementById('cartCount');
  if (el) {
    el.classList.remove('bump');
    void el.offsetWidth; // trigger reflow
    el.classList.add('bump');
  }
}

// ===== WHATSAPP ORDER =====
function orderViaWhatsApp() {
  if (cart.length === 0) return;

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  let message = '🍽️ *New Order from Khafayef Website*\n\n';
  message += '📋 *Order Details:*\n';
  message += '─────────────────\n';

  cart.forEach((item, i) => {
    message += `${i + 1}. ${item.name} x${item.qty} — AED ${(item.price * item.qty).toFixed(2)}\n`;
  });

  message += '─────────────────\n';
  message += `💰 *Subtotal: AED ${subtotal.toFixed(2)}*\n\n`;
  message += '📍 *Delivery Address:* \n';
  message += '📞 *Contact:* \n\n';
  message += '_Please confirm the order and delivery details._';

  const encodedMsg = encodeURIComponent(message);
  if (window.khTrackOrder) window.khTrackOrder();
  window.open(`https://wa.me/971507990910?text=${encodedMsg}`, '_blank');

  closeCart();
}

function orderViaCall() {
  if (window.khTrackOrder) window.khTrackOrder();
  window.location.href = 'tel:+971507990910';
}

// ===== TOAST NOTIFICATIONS =====
function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fas fa-check-circle"></i><span>${escapeHTML(message)}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// ===== BACK TO TOP =====
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== SCROLL EFFECTS =====
function initScrollEffects() {
  // Parallax effect for hero
  window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero-parallax');
    if (hero) {
      const scrolled = window.scrollY;
      hero.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
  });
}

// ===== AOS INIT =====
function initAOS() {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      disable: window.innerWidth < 768
    });
  }
}

// ===== UTILITY =====
function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ===== HASH-BASED CATEGORY FILTER =====
function initHashCategoryFilter() {
  function applyHash() {
    const hash = window.location.hash.replace('#', '');
    if (hash && VALID_CATEGORIES.includes(hash)) {
      const tab = document.querySelector(`.menu-tab[data-category="${hash}"]`);
      if (tab) {
        document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        currentCategory = hash;
        displayCount = 24;
        renderMenuItems();
        setTimeout(() => {
          const menuSection = document.getElementById('menu');
          if (menuSection) {
            menuSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 500);
      }
    }
  }
  // Apply on initial load
  setTimeout(applyHash, 300);
  // Apply when hash changes (e.g. clicking internal links)
  window.addEventListener('hashchange', applyHash);
}

// ===== LAZY MAP LOADING =====
function initLazyMap() {
  const mapIframe = document.getElementById('contactMap');
  const placeholder = document.getElementById('mapPlaceholder');
  if (!mapIframe || !placeholder) return;

  function loadMap() {
    const src = mapIframe.getAttribute('data-src');
    if (src && !mapIframe.src) {
      mapIframe.src = src;
      mapIframe.style.display = 'block';
      placeholder.style.display = 'none';
    }
  }

  // Load on click
  placeholder.addEventListener('click', loadMap);

  // Also load when section scrolls into view
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          loadMap();
          observer.disconnect();
        }
      });
    }, { rootMargin: '200px' });
    observer.observe(mapIframe.parentElement);
  }
}
