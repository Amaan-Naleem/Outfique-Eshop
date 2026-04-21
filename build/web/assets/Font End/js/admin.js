// ── DATA ──
const DEFAULT_PRODUCTS = [
  { id:1, name:"Obsidian Blazer", price:289, category:"Women", image:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&q=80", badge:"New", type:"default" },
  { id:2, name:"Ivory Silk Blouse", price:165, category:"Women", image:"https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=500&q=80", badge:"Sale", type:"default" },
  { id:3, name:"Charcoal Overcoat", price:425, category:"Men", image:"https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=500&q=80", badge:"", type:"default" },
  { id:4, name:"Heritage Loafer", price:198, category:"Footwear", image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80", badge:"Limited", type:"default" },
  { id:5, name:"Cashmere Knit", price:310, category:"Women", image:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500&q=80", badge:"", type:"default" },
  { id:6, name:"Linen Wide-Leg", price:235, category:"Men", image:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&q=80", badge:"New", type:"default" },
];

function initProducts() {
  if (!localStorage.getItem('outfique_products')) {
    localStorage.setItem('outfique_products', JSON.stringify(DEFAULT_PRODUCTS));
  }
}

function getAllProducts() {
  const s = localStorage.getItem('outfique_products');
  return s ? JSON.parse(s) : DEFAULT_PRODUCTS;
}

function saveProducts(arr) {
  localStorage.setItem('outfique_products', JSON.stringify(arr));
}

// ── NAVIGATION ──
function showPanel(id, btn) {
  document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(b=>b.classList.remove('active'));
  document.getElementById('panel-'+id).classList.add('active');
  if(btn) btn.classList.add('active');

  const titles = { dashboard:'Dashboard', add:'Add Product', manage:'Manage Products' };
  document.getElementById('topbarTitle').textContent = titles[id] || id;

  if(id==='dashboard') renderDashboard();
  if(id==='manage') renderTable(getAllProducts());
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('active');
  document.getElementById('sidebarOverlay').classList.toggle('active');
}

// ── DASHBOARD ──
function renderDashboard() {
  const all = getAllProducts();
  const totalPrice = all.reduce((s,p)=>s+Number(p.price),0);
  const avg = all.length ? Math.round(totalPrice/all.length) : 0;
  const customCount = all.filter(p => !p.type || p.type !== 'default').length;

  document.getElementById('dashTotal').textContent = all.length;
  document.getElementById('dashCustom').textContent = customCount;
  document.getElementById('dashAvg').textContent = '$'+avg;
  updateCount();

  const list = document.getElementById('dashRecentList');
  const recent = [...all].reverse().slice(0,4);
  if(!recent.length){ list.innerHTML='<p style="color:var(--text-muted);font-size:.72rem">No products yet.</p>'; return; }
  list.innerHTML = recent.map(p=>`
    <div style="display:flex;align-items:center;gap:1rem;padding:.9rem 0;border-bottom:1px solid var(--border)">
      <img src="${p.image}" style="width:44px;height:44px;object-fit:cover;border-radius:4px;border:1px solid var(--border)" onerror="this.src='https://via.placeholder.com/44x44/2a2826/c9a84c?text=?'"/>
      <div style="flex:1">
        <div style="font-size:.8rem;font-weight:500">${p.name}</div>
        <div style="font-size:.62rem;color:var(--text-muted);margin-top:.15rem">${p.category}</div>
      </div>
      <div style="font-weight:600;color:var(--gold);font-size:.85rem">$${Number(p.price).toFixed(2)}</div>
    </div>`).join('');
}

// ── PRODUCT TABLE ──
let searchQuery = '';
function renderTable(products) {
  const body = document.getElementById('productTableBody');
  const empty = document.getElementById('emptyState');
  const filtered = products.filter(p=>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if(!filtered.length){ body.innerHTML=''; empty.style.display='block'; return; }
  empty.style.display='none';

  body.innerHTML = filtered.map(p=>`
    <tr>
      <td>
        <img src="${p.image}" class="prod-img-thumb" alt="${p.name}" onerror="this.src='https://via.placeholder.com/44x44/2a2826/c9a84c?text=?'"/>
      </td>
      <td class="prod-name-cell">${p.name}</td>
      <td class="prod-price-cell">$${Number(p.price).toFixed(2)}</td>
      <td><span class="prod-cat-pill">${p.category}</span></td>
      <td><span class="prod-type-pill">In Stock</span></td>
      <td><button class="btn-delete" onclick="confirmDelete('${p.id}')">Delete</button></td>
    </tr>`).join('');
}

function filterProducts(val) {
  searchQuery = val;
  renderTable(getAllProducts());
}

// ── ADD PRODUCT ──
function addProduct() {
  const name = document.getElementById('pName').value.trim();
  const price = document.getElementById('pPrice').value.trim();
  const category = document.getElementById('pCategory').value;
  const image = document.getElementById('pImage').value.trim();
  const badge = document.getElementById('pBadge').value;

  if(!name){ showToast('⚠ Product name is required'); return; }
  if(!price || isNaN(price) || Number(price)<=0){ showToast('⚠ Enter a valid price'); return; }
  if(!category){ showToast('⚠ Please select a category'); return; }
  if(!image){ showToast('⚠ Image URL is required'); return; }

  const all = getAllProducts();
  const newId = Date.now();
  all.push({ id:newId, name, price:Number(price), category, image, badge });
  saveProducts(all);

  showToast('✓ Product added successfully!');
  document.getElementById('formSuccess').classList.add('show');
  setTimeout(()=>document.getElementById('formSuccess').classList.remove('show'), 3500);
  updateCount();
  resetForm();
}

function resetForm() {
  ['pName','pPrice','pImage'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('pCategory').value='';
  document.getElementById('pBadge').value='';
  document.getElementById('imgPreview').innerHTML='<span>Image preview will appear here</span>';
}

function previewImage() {
  const url = document.getElementById('pImage').value;
  const preview = document.getElementById('imgPreview');
  if(url) {
    preview.innerHTML=`<img src="${url}" onerror="this.parentElement.innerHTML='<span>Invalid image URL</span>'"/>`;
  } else {
    preview.innerHTML='<span>Image preview will appear here</span>';
  }
}

// ── DELETE ──
function deleteProduct(id) {
  const updated = getAllProducts().filter(p => String(p.id) !== String(id));
  saveProducts(updated);
  renderTable(updated);
  updateCount();
  showToast('Product deleted');
  renderDashboard();
}

// ── COUNT ──
function updateCount() {
  const count = getAllProducts().length;
  document.getElementById('topbarCount').textContent = count+' Products';
}

// ── TOAST ──
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'), 2800);
}

// ── INIT ──
initProducts();
renderDashboard();
updateCount();