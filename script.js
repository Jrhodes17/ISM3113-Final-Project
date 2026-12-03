const PRODUCT_KEY = "goodfind.products";
const CHAT_KEY = "goodfind.chats";
const REQUEST_KEY = "goodfind.requests";
const CATALOG_VERSION_KEY = "goodfind.catalog-version";

const rentalProducts = [
  { id: "rental-compact", name: "Economy car rental", category: "Car Rentals", price: 39, rating: 4.5, stock: 8, description: "Sample from-rate per day. Live quotes vary by pickup location, dates, driver, and fees." },
  { id: "rental-suv", name: "Standard SUV rental", category: "Car Rentals", price: 68, rating: 4.6, stock: 6, description: "Sample from-rate per day. Live quotes vary by pickup location, dates, driver, and fees." },
  { id: "rental-electric", name: "Electric car rental", category: "Car Rentals", price: 74, rating: 4.7, stock: 5, description: "Sample from-rate per day. Live quotes vary by pickup location, dates, driver, and fees." },
  { id: "rental-premium", name: "Premium sedan rental", category: "Car Rentals", price: 96, rating: 4.5, stock: 4, description: "Sample from-rate per day. Live quotes vary by pickup location, dates, driver, and fees." }
];

const starterProducts = [
  { id: "p1", name: "Studio wireless headphones", category: "Electronics", price: 89, rating: 4.8, stock: 18, description: "Comfortable over-ear listening with long battery life and balanced sound." },
  { id: "p2", name: "Arc table lamp", category: "Home & Living", price: 64, rating: 4.6, stock: 12, description: "An adjustable warm glow and a clean silhouette for your reading spot." },
  { id: "p3", name: "Everyday insulated bottle", category: "Outdoor & Sports", price: 32, rating: 4.7, stock: 30, description: "A durable double-wall bottle made to keep daily essentials close." },
  { id: "p4", name: "Borough canvas tote", category: "Fashion", price: 38, rating: 4.4, stock: 21, description: "A sturdy everyday carryall with room for errands, books, and more." },
  { id: "p5", name: "Ribbed ceramic mug set", category: "Kitchen & Dining", price: 48, rating: 4.9, stock: 9, description: "A pair of tactile stoneware mugs for slow mornings and good coffee." },
  { id: "p6", name: "Compact instant camera", category: "Electronics", price: 149, rating: 4.5, stock: 7, description: "A playful point-and-shoot camera that turns moments into keepsakes." },
  { id: "p7", name: "Daily face moisturizer", category: "Beauty & Personal Care", price: 24, rating: 4.6, stock: 26, description: "A lightweight daily moisturizer for a simple skin-care routine." },
  { id: "p8", name: "Classic leather sneakers", category: "Shoes", price: 78, rating: 4.5, stock: 14, description: "Easy-to-style low-top sneakers built for everyday wear." },
  { id: "p9", name: "Hardcover illustrated cookbook", category: "Books", price: 35, rating: 4.8, stock: 11, description: "A richly illustrated collection of approachable recipes and kitchen ideas." },
  { id: "p10", name: "Modular building set", category: "Toys & Games", price: 42, rating: 4.7, stock: 16, description: "A creative building kit for open-ended play and family game nights." },
  { id: "p11", name: "Everyday pet harness", category: "Pet Supplies", price: 29, rating: 4.4, stock: 20, description: "A comfortable adjustable harness for daily walks with your dog." },
  { id: "p12", name: "Ergonomic desk chair", category: "Office", price: 219, rating: 4.6, stock: 6, description: "Supportive seating with adjustable height for a more comfortable workspace." },
  { id: "p13", name: "Stainless steel cookware set", category: "Kitchen & Dining", price: 189, rating: 4.7, stock: 8, description: "A versatile cookware set for everyday meals and weekend cooking." },
  { id: "p14", name: "Lightweight running shoes", category: "Outdoor & Sports", price: 112, rating: 4.5, stock: 13, description: "Cushioned neutral trainers for daily miles and active weekends." },
  { id: "p15", name: "Mineral sunscreen SPF 50", category: "Beauty & Personal Care", price: 19, rating: 4.3, stock: 32, description: "Broad-spectrum mineral sun protection for everyday outdoor time." },
  { id: "p16", name: "Linen duvet cover", category: "Home & Living", price: 139, rating: 4.8, stock: 10, description: "A breathable linen duvet cover with a soft, lived-in texture." },
  { id: "p17", name: "Bluetooth portable speaker", category: "Electronics", price: 59, rating: 4.4, stock: 24, description: "A compact wireless speaker for music at home or on the go." },
  { id: "p18", name: "Everyday diaper backpack", category: "Baby & Kids", price: 84, rating: 4.6, stock: 9, description: "A practical hands-free bag with organized storage for family outings." },
  { id: "p19", name: "Minimal gold-tone hoops", category: "Jewelry", price: 46, rating: 4.5, stock: 17, description: "Lightweight polished hoops designed to work from day to evening." },
  { id: "p20", name: "Organic coffee sampler", category: "Food & Drink", price: 28, rating: 4.7, stock: 25, description: "A tasting set of small-batch whole-bean coffees from varied origins." },
  { id: "p21", name: "Compact cordless drill", category: "Tools & Automotive", price: 99, rating: 4.6, stock: 8, description: "A versatile cordless drill kit for household fixes and weekend projects." },
  { id: "p22", name: "Polarized everyday sunglasses", category: "Fashion", price: 55, rating: 4.2, stock: 19, description: "Classic lightweight frames with polarized lenses for daily wear." },
  { id: "p23", name: "Memory foam pillow pair", category: "Home & Living", price: 72, rating: 4.5, stock: 15, description: "A supportive pair of pillows designed for comfortable nightly rest." },
  { id: "p24", name: "Wireless mechanical keyboard", category: "Office", price: 129, rating: 4.7, stock: 5, description: "A compact wireless keyboard with satisfying mechanical switches." },
  ...rentalProducts
];

function readStore(key, fallback) {
  const saved = localStorage.getItem(key);
  return saved === null ? fallback : JSON.parse(saved);
}

function writeStore(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

let products = readStore(PRODUCT_KEY, starterProducts);
if (localStorage.getItem(CATALOG_VERSION_KEY) !== "2") {
  const missingRentals = rentalProducts.filter((rental) => !products.some((product) => product.id === rental.id));
  if (missingRentals.length) {
    products = [...products, ...missingRentals];
    writeStore(PRODUCT_KEY, products);
  }
  localStorage.setItem(CATALOG_VERSION_KEY, "2");
}
let requests = readStore(REQUEST_KEY, []);
let chats = readStore(CHAT_KEY, []);
const comparedProducts = new Set();
let activeConversationId = null;
let productQuery = "";

const productGrid = document.querySelector("#productGrid");
const categoryFilter = document.querySelector("#categoryFilter");
const priceFilter = document.querySelector("#priceFilter");
const ratingFilter = document.querySelector("#ratingFilter");
const sortFilter = document.querySelector("#sortFilter");
const productSearch = document.querySelector("#productSearch");
const productRows = document.querySelector("#productRows");
const productForm = document.querySelector("#productForm");
const chat = document.querySelector(".chat");
const chatMessages = document.querySelector("#chatMessages");
const adminBackdrop = document.querySelector("#adminBackdrop");
const requestBackdrop = document.querySelector("#requestBackdrop");

function makeId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function productIcon(category) {
  const icons = {
    "Electronics": "◉", "Home & Living": "◒", "Outdoor & Sports": "⌁",
    "Fashion": "◫", "Kitchen & Dining": "◍", "Beauty & Personal Care": "✳",
    "Shoes": "⌑", "Books": "▤", "Toys & Games": "◇", "Pet Supplies": "⌂",
    "Office": "▧", "Baby & Kids": "♡", "Jewelry": "✧", "Food & Drink": "◌",
    "Tools & Automotive": "⌘", "Car Rentals": "↗"
  };
  return icons[category] || "✳";
}

function retailerSearches(product) {
  const query = encodeURIComponent(product.name);
  if (product.category === "Car Rentals") {
    return [
      ["Hertz", "https://www.hertz.com/us/en"],
      ["Enterprise", "https://www.enterprise.com/en/home.html"]
    ];
  }
  return [
    ["Amazon", `https://www.amazon.com/s?k=${query}`],
    ["Costco", `https://www.costco.com/CatalogSearch?keyword=${query}`],
    ["Target", `https://www.target.com/s?searchTerm=${query}`]
  ];
}

function priceLabel(product) {
  const price = `$${Number(product.price).toFixed(2)}`;
  return product.category === "Car Rentals" ? `From ${price}/day` : price;
}

function renderCategories() {
  const categories = [...new Set(products.map((product) => product.category))].sort();
  const current = categoryFilter.value || "all";
  categoryFilter.replaceChildren(new Option("All products", "all"));
  categories.forEach((category) => categoryFilter.add(new Option(category, category)));
  if (categories.includes(current)) categoryFilter.value = current;

  const chips = document.querySelector("#categoryChips");
  chips.replaceChildren();
  [["All finds", "all"], ...categories.map((category) => [category, category])].forEach(([label, value]) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `category-chip${categoryFilter.value === value ? " active" : ""}`;
    chip.textContent = label;
    chip.addEventListener("click", () => {
      categoryFilter.value = value;
      renderProducts();
    });
    chips.append(chip);
  });
}

function visibleProducts() {
  const query = productQuery.toLowerCase();
  let filtered = products.filter((product) => {
    const matchesText = `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(query);
    const matchesCategory = categoryFilter.value === "all" || product.category === categoryFilter.value;
    const matchesRating = Number(product.rating) >= Number(ratingFilter.value);
    const matchesPrice = priceFilter.value === "all"
      || (priceFilter.value === "under50" && Number(product.price) < 50)
      || (priceFilter.value === "50to150" && Number(product.price) >= 50 && Number(product.price) <= 150)
      || (priceFilter.value === "over150" && Number(product.price) > 150);
    return matchesText && matchesCategory && matchesRating && matchesPrice;
  });
  if (sortFilter.value === "price-low") filtered = filtered.sort((a, b) => Number(a.price) - Number(b.price));
  if (sortFilter.value === "price-high") filtered = filtered.sort((a, b) => Number(b.price) - Number(a.price));
  if (sortFilter.value === "rating") filtered = filtered.sort((a, b) => Number(b.rating) - Number(a.rating));
  return filtered;
}

function renderProducts() {
  renderCategories();
  const shown = visibleProducts();
  const empty = document.querySelector("#emptyProducts");
  document.querySelector("#productCount").textContent = `${shown.length} ${shown.length === 1 ? "find" : "finds"}`;
  empty.hidden = shown.length > 0;
  productGrid.replaceChildren();

  shown.forEach((product, index) => {
    const card = document.createElement("article");
    card.className = "product-card";
    const art = document.createElement("div");
    art.className = `product-art art-${index % 6}`;
    const artIcon = document.createElement("span");
    artIcon.textContent = productIcon(product.category);
    art.append(artIcon);
    const category = document.createElement("span");
    category.className = "product-category";
    category.textContent = product.category;
    art.append(category);
    card.append(art);

    const info = document.createElement("div");
    info.className = "product-info";
    const titleRow = document.createElement("div");
    titleRow.className = "product-title-row";
    const title = document.createElement("h3");
    title.textContent = product.name;
    const price = document.createElement("strong");
    price.textContent = priceLabel(product);
    titleRow.append(title, price);
    const rating = document.createElement("p");
    rating.className = "product-rating";
    rating.textContent = product.category === "Car Rentals"
      ? `★ ${Number(product.rating).toFixed(1)}  ·  ${product.stock} rental options`
      : `★ ${Number(product.rating).toFixed(1)}  ·  ${product.stock} in stock`;
    const description = document.createElement("p");
    description.className = "product-description";
    description.textContent = product.description;
    const retailerLinks = document.createElement("div");
    retailerLinks.className = "retailer-links";
    const retailerLabel = document.createElement("span");
    retailerLabel.className = "retailer-label";
    retailerLabel.textContent = "Search at";
    retailerLinks.append(retailerLabel);
    retailerSearches(product).forEach(([retailer, url]) => {
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = retailer;
      retailerLinks.append(link);
    });
    const actions = document.createElement("div");
    actions.className = "product-actions";
    const detailButton = document.createElement("button");
    detailButton.type = "button";
    detailButton.className = "detail-button";
    detailButton.textContent = "Details";
    detailButton.setAttribute("aria-expanded", "false");
    detailButton.addEventListener("click", () => {
      const expanded = description.classList.toggle("visible");
      detailButton.textContent = expanded ? "Hide details" : "Details";
      detailButton.setAttribute("aria-expanded", String(expanded));
    });
    const compareButton = document.createElement("button");
    compareButton.type = "button";
    compareButton.className = `compare-select${comparedProducts.has(product.id) ? " selected" : ""}`;
    compareButton.textContent = comparedProducts.has(product.id) ? "✓ Compare added" : "＋ Compare";
    compareButton.addEventListener("click", () => toggleCompared(product.id));
    actions.append(detailButton, compareButton);
    info.append(titleRow, rating, description, retailerLinks, actions);
    card.append(info);
    productGrid.append(card);
  });
  updateCompareBar();
}

function toggleCompared(id) {
  if (comparedProducts.has(id)) comparedProducts.delete(id);
  else if (comparedProducts.size < 4) comparedProducts.add(id);
  else window.alert("You can compare up to four products at a time.");
  renderProducts();
}

function updateCompareBar() {
  const bar = document.querySelector("#compareBar");
  document.querySelector("#compareCount").textContent = String(comparedProducts.size);
  bar.hidden = comparedProducts.size === 0;
}

function renderComparison() {
  const selected = products.filter((product) => comparedProducts.has(product.id));
  const table = document.createElement("table");
  table.className = "comparison-table";
  const fields = [
    ["Product", (product) => product.name],
    ["Category", (product) => product.category],
    ["Price", priceLabel],
    ["Rating", (product) => `★ ${Number(product.rating).toFixed(1)}`],
    ["Availability", (product) => product.category === "Car Rentals" ? `${product.stock} rental options` : `${product.stock} in stock`],
    ["About", (product) => product.description],
    ["Search retailers", (product) => {
      const links = document.createElement("div");
      links.className = "comparison-retailers";
      retailerSearches(product).forEach(([retailer, url]) => {
        const link = document.createElement("a");
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = `${retailer} ↗`;
        links.append(link);
      });
      return links;
    }]
  ];
  fields.forEach(([label, valueFor]) => {
    const row = table.insertRow();
    const heading = document.createElement("th");
    heading.scope = "row";
    heading.textContent = label;
    row.append(heading);
    selected.forEach((product) => {
      const cell = row.insertCell();
      const value = valueFor(product);
      if (value instanceof Node) cell.append(value);
      else cell.textContent = value;
    });
  });
  document.querySelector("#comparisonTable").replaceChildren(table);
}

function renderAdminProducts() {
  productRows.replaceChildren();
  products.forEach((product) => {
    const row = productRows.insertRow();
    const availability = product.category === "Car Rentals" ? `${product.stock} options` : String(product.stock);
    [product.name, product.category, priceLabel(product), availability].forEach((value) => {
      const cell = row.insertCell();
      cell.textContent = value;
    });
    const actions = row.insertCell();
    actions.className = "table-actions";
    const edit = document.createElement("button");
    edit.type = "button";
    edit.textContent = "Edit";
    edit.addEventListener("click", () => showProductForm(product));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => {
      if (!window.confirm(`Remove “${product.name}” from the catalogue?`)) return;
      products = products.filter((item) => item.id !== product.id);
      comparedProducts.delete(product.id);
      writeStore(PRODUCT_KEY, products);
      renderAdminProducts();
      renderProducts();
    });
    actions.append(edit, remove);
  });
}

function showProductForm(product = null) {
  productForm.hidden = false;
  productForm.reset();
  productForm.elements.id.value = product?.id || "";
  productForm.elements.name.value = product?.name || "";
  productForm.elements.category.value = product?.category || "";
  productForm.elements.price.value = product?.price ?? "";
  productForm.elements.rating.value = product?.rating ?? "4.5";
  productForm.elements.stock.value = product?.stock ?? "";
  productForm.elements.description.value = product?.description || "";
  document.querySelector("#productFormTitle").textContent = product ? "Edit product" : "Add product";
  productForm.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function renderChats() {
  chats = readStore(CHAT_KEY, []);
  const list = document.querySelector("#conversationList");
  list.replaceChildren();
  document.querySelector("#chatBadge").textContent = String(chats.length);
  if (chats.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No support chats yet.";
    list.append(empty);
    activeConversationId = null;
    document.querySelector("#conversationTitle").textContent = "Choose a conversation";
    document.querySelector("#adminChatMessages").replaceChildren();
    return;
  }
  chats.forEach((conversation) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = `conversation-item${conversation.id === activeConversationId ? " active" : ""}`;
    const customer = document.createElement("strong");
    customer.textContent = conversation.customer;
    const lastMessage = document.createElement("small");
    lastMessage.textContent = conversation.messages.at(-1)?.text || "New conversation";
    item.append(customer, lastMessage);
    item.addEventListener("click", () => {
      activeConversationId = conversation.id;
      renderChats();
    });
    list.append(item);
  });
  if (!chats.some((conversation) => conversation.id === activeConversationId)) activeConversationId = chats[0].id;
  renderChatDetail();
}

function renderChatDetail() {
  const conversation = chats.find((item) => item.id === activeConversationId);
  if (!conversation) return;
  document.querySelector("#conversationTitle").textContent = conversation.customer;
  const messages = document.querySelector("#adminChatMessages");
  messages.replaceChildren();
  conversation.messages.forEach((entry) => {
    const bubble = document.createElement("div");
    bubble.className = `admin-message ${entry.role === "admin" ? "from-admin" : "from-customer"}`;
    const role = document.createElement("strong");
    role.textContent = entry.role === "admin" ? "Support" : conversation.customer;
    const text = document.createElement("p");
    text.textContent = entry.text;
    bubble.append(role, text);
    messages.append(bubble);
  });
  messages.scrollTop = messages.scrollHeight;
}

function renderRequests() {
  requests = readStore(REQUEST_KEY, []);
  document.querySelector("#requestBadge").textContent = String(requests.filter((request) => !["Resolved", "Declined", "Integrated"].includes(request.status)).length);
  const list = document.querySelector("#requestsList");
  list.replaceChildren();
  if (requests.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No support requests yet.";
    list.append(empty);
    return;
  }
  requests.forEach((request) => {
    const card = document.createElement("article");
    card.className = "request-card";
    const heading = document.createElement("div");
    heading.className = "request-card-heading";
    const contact = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = request.type === "website" ? `Website suggestion · ${request.name}` : request.name;
    contact.append(name);
    if (request.email) {
      const email = document.createElement("a");
      email.href = `mailto:${request.email}`;
      email.textContent = request.email;
      contact.append(email);
    } else {
      const submittedVia = document.createElement("small");
      submittedVia.textContent = "Submitted via support chat";
      contact.append(submittedVia);
    }
    const status = document.createElement("select");
    status.setAttribute("aria-label", `Status for request from ${request.name}`);
    const statuses = request.type === "website" ? ["New", "Reviewing", "Integrated", "Declined"] : ["New", "In progress", "Resolved"];
    statuses.forEach((value) => status.add(new Option(value, value)));
    status.value = request.status;
    status.addEventListener("change", () => {
      requests = requests.map((item) => item.id === request.id ? { ...item, status: status.value } : item);
      writeStore(REQUEST_KEY, requests);
      renderRequests();
    });
    heading.append(contact, status);
    const message = document.createElement("p");
    message.textContent = request.message;
    const date = document.createElement("small");
    date.textContent = new Date(request.createdAt).toLocaleString();
    card.append(heading, message, date);
    list.append(card);
  });
}

function setChat(open) {
  chat.classList.toggle("open", open);
  document.querySelector("#chatToggle").setAttribute("aria-expanded", String(open));
  document.querySelector("#chatPanel").setAttribute("aria-hidden", String(!open));
  if (open) document.querySelector("#chatForm input").focus();
}

function appendChatMessage(role, text) {
  const bubble = document.createElement("div");
  bubble.className = `message ${role === "customer" ? "user" : "bot"}`;
  bubble.textContent = text;
  chatMessages.append(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function renderCustomerChat() {
  chats = readStore(CHAT_KEY, []);
  const conversation = chats.find((item) => item.id === "local-support-chat");
  chatMessages.replaceChildren();
  if (!conversation || conversation.messages.length === 0) {
    appendChatMessage("bot", "Hi! How can we help you today?");
    return;
  }
  conversation.messages.forEach((entry) => appendChatMessage(entry.role, entry.text));
}

document.querySelector("#shopSearch").addEventListener("submit", (event) => {
  event.preventDefault();
  productQuery = productSearch.value.trim();
  renderProducts();
  document.querySelector("#products").scrollIntoView({ behavior: "smooth" });
});
productSearch.addEventListener("input", () => {
  productQuery = productSearch.value.trim();
  renderProducts();
});
[categoryFilter, priceFilter, ratingFilter, sortFilter].forEach((filter) => filter.addEventListener("change", renderProducts));
document.querySelector("#clearFilters").addEventListener("click", () => {
  categoryFilter.value = "all";
  priceFilter.value = "all";
  ratingFilter.value = "0";
  sortFilter.value = "recommended";
  productSearch.value = "";
  productQuery = "";
  renderProducts();
});
document.querySelector("#clearCompare").addEventListener("click", () => {
  comparedProducts.clear();
  renderProducts();
});
document.querySelector("#compareOpen").addEventListener("click", () => {
  renderComparison();
  document.querySelector("#compareBackdrop").classList.add("open");
  document.querySelector("#compareBackdrop").setAttribute("aria-hidden", "false");
});
document.querySelector("#compareClose").addEventListener("click", () => {
  document.querySelector("#compareBackdrop").classList.remove("open");
  document.querySelector("#compareBackdrop").setAttribute("aria-hidden", "true");
});

document.querySelector("#chatToggle").addEventListener("click", () => setChat(!chat.classList.contains("open")));
document.querySelector("#chatClose").addEventListener("click", () => setChat(false));
document.querySelector("#chatForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = event.currentTarget.querySelector("input");
  const text = input.value.trim();
  if (!text) return;
  chats = readStore(CHAT_KEY, []);
  let conversation = chats.find((item) => item.id === "local-support-chat");
  if (!conversation) {
    conversation = { id: "local-support-chat", customer: "Guest visitor", messages: [] };
    chats.push(conversation);
  }
  conversation.messages.push({ role: "customer", text, createdAt: new Date().toISOString() });
  let botReply;
  const requestsToAddWebsite = /\b(add|include|request|support|new)\b/i.test(text)
    && /\b(website|web site|site|store|seller|retailer)\b/i.test(text);
  if (conversation.awaitingWebsite) {
    requests = readStore(REQUEST_KEY, []);
    requests.unshift({
      id: makeId("website"),
      type: "website",
      name: "Guest visitor",
      email: "",
      message: `Please add this website to product comparisons: ${text}`,
      status: "New",
      createdAt: new Date().toISOString()
    });
    writeStore(REQUEST_KEY, requests);
    conversation.awaitingWebsite = false;
    botReply = "Thanks — I added that website suggestion to the admin queue. It can be enabled in comparisons once a price feed is connected.";
    renderRequests();
  } else if (requestsToAddWebsite) {
    conversation.awaitingWebsite = true;
    botReply = "Sure — send the retailer name or website address, and I’ll add it to the admin review queue.";
  } else {
    botReply = "Thanks for reaching out. Our support team will follow up here.";
  }
  conversation.messages.push({ role: "bot", text: botReply, createdAt: new Date().toISOString() });
  writeStore(CHAT_KEY, chats);
  input.value = "";
  renderCustomerChat();
});

document.querySelector("#adminLaunch").addEventListener("click", () => {
  renderAdminProducts();
  renderChats();
  renderRequests();
  adminBackdrop.classList.add("open");
  adminBackdrop.setAttribute("aria-hidden", "false");
});
document.querySelector("#adminClose").addEventListener("click", () => {
  adminBackdrop.classList.remove("open");
  adminBackdrop.setAttribute("aria-hidden", "true");
  renderCustomerChat();
});
document.querySelectorAll("[data-admin-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-admin-tab]").forEach((tab) => tab.classList.toggle("selected", tab === button));
    const viewId = `admin${button.dataset.adminTab[0].toUpperCase()}${button.dataset.adminTab.slice(1)}`;
    document.querySelectorAll(".admin-view").forEach((view) => view.classList.toggle("active", view.id === viewId));
    if (button.dataset.adminTab === "chats") renderChats();
    if (button.dataset.adminTab === "requests") renderRequests();
  });
});
document.querySelector("#addProduct").addEventListener("click", () => showProductForm());
document.querySelector("#cancelProduct").addEventListener("click", () => { productForm.hidden = true; });
productForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(productForm);
  const id = data.get("id") || makeId("p");
  const previous = products.find((product) => product.id === id);
  const updated = {
    id,
    name: data.get("name").trim(),
    category: data.get("category").trim(),
    price: Number(data.get("price")),
    rating: Number(data.get("rating")),
    stock: Number(data.get("stock")),
    description: data.get("description").trim()
  };
  products = previous ? products.map((product) => product.id === id ? updated : product) : [...products, updated];
  writeStore(PRODUCT_KEY, products);
  productForm.hidden = true;
  renderAdminProducts();
  renderProducts();
});
document.querySelector("#adminReplyForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = event.currentTarget.elements.reply;
  const text = input.value.trim();
  if (!text || !activeConversationId) return;
  chats = readStore(CHAT_KEY, []);
  const conversation = chats.find((item) => item.id === activeConversationId);
  if (!conversation) return;
  conversation.messages.push({ role: "admin", text, createdAt: new Date().toISOString() });
  writeStore(CHAT_KEY, chats);
  input.value = "";
  renderChats();
});

function setRequestOpen(open) {
  requestBackdrop.classList.toggle("open", open);
  requestBackdrop.setAttribute("aria-hidden", String(!open));
  if (open) document.querySelector("#requestForm input").focus();
}
document.querySelector("#requestLaunch").addEventListener("click", () => setRequestOpen(true));
document.querySelector("#requestClose").addEventListener("click", () => setRequestOpen(false));
requestBackdrop.addEventListener("click", (event) => {
  if (event.target === requestBackdrop) setRequestOpen(false);
});
document.querySelector("#requestForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  requests = readStore(REQUEST_KEY, []);
  requests.unshift({
    id: makeId("r"),
    type: "support",
    name: data.get("name").trim(),
    email: data.get("email").trim(),
    message: data.get("message").trim(),
    status: "New",
    createdAt: new Date().toISOString()
  });
  writeStore(REQUEST_KEY, requests);
  form.reset();
  document.querySelector("#requestStatus").textContent = "Request saved in this demo. Our team will be in touch.";
  renderRequests();
});

const authBackdrop = document.querySelector("#authBackdrop");
const authForm = document.querySelector("#authForm");
const authStatus = document.querySelector("#authStatus");
const signInButton = document.querySelector("#signInButton");
function setAuthOpen(open) {
  authBackdrop.classList.toggle("open", open);
  authBackdrop.setAttribute("aria-hidden", String(!open));
  if (open) authForm.querySelector("input").focus();
}
signInButton.addEventListener("click", () => setAuthOpen(true));
document.querySelector("#authClose").addEventListener("click", () => setAuthOpen(false));
authBackdrop.addEventListener("click", (event) => {
  if (event.target === authBackdrop) setAuthOpen(false);
});
authForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = new FormData(authForm).get("email");
  signInButton.textContent = "Signed in";
  signInButton.classList.add("signed-in");
  authStatus.textContent = `Welcome, ${email}`;
  window.setTimeout(() => setAuthOpen(false), 700);
});
document.querySelector("#guestButton").addEventListener("click", () => {
  signInButton.textContent = "Guest";
  signInButton.classList.add("signed-in");
  authStatus.textContent = "Guest mode enabled";
  window.setTimeout(() => setAuthOpen(false), 600);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setAuthOpen(false);
    setChat(false);
    setRequestOpen(false);
    adminBackdrop.classList.remove("open");
    adminBackdrop.setAttribute("aria-hidden", "true");
    document.querySelector("#compareBackdrop").classList.remove("open");
    document.querySelector("#compareBackdrop").setAttribute("aria-hidden", "true");
  }
});

renderProducts();
renderCustomerChat();
