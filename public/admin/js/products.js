let products = [];
let categories = [];
let editingId = null;
let variantCounter = 0;
let uploadedImageUrls = []; // Lưu URLs của các hình ảnh đã upload hoặc hiện có
let selectedFiles = []; // Lưu files được chọn để upload

// Load products
const loadProducts = async () => {
  try {
    const response = await productsAPI.getAll();
    products = response.data;
    renderProducts();
  } catch (error) {
    showAlert('error', error.message);
  }
};

// Load categories for dropdown
const loadCategories = async () => {
  try {
    const response = await categoriesAPI.getAll();
    categories = response.data;
    renderCategoryOptions();
  } catch (error) {
    console.error('Error loading categories:', error);
  }
};

// Render category options
const renderCategoryOptions = () => {
  const select = document.getElementById('productCategory');
  if (select) {
    select.innerHTML = '<option value="">Chọn danh mục</option>' +
      categories.map(cat => `<option value="${cat.id}">${cat.name}</option>`).join('');
  }
};

// Render products table
const renderProducts = () => {
  const tbody = document.getElementById('productsTableBody');
  
  if (products.length === 0) {
    tbody.innerHTML = '<tr><td colspan="9" style="text-align: center; padding: 40px;">Chưa có sản phẩm nào</td></tr>';
    return;
  }
  
  tbody.innerHTML = products.map(product => {
    let images = [];
    try {
      images = typeof product.images === 'string' ? JSON.parse(product.images) : product.images || [];
    } catch (e) {
      images = [];
    }
    
    const mainImage = images.length > 0 ? images[0] : null;
    const price = product.sale_price || product.price;
    const originalPrice = product.sale_price ? product.price : null;
    
    return `
      <tr>
        <td>${product.id}</td>
        <td>${product.name}</td>
        <td>${product.category_name || 'N/A'}</td>
        <td>
          ${originalPrice ? `<span style="text-decoration: line-through; color: #999;">${formatPrice(originalPrice)}</span><br>` : ''}
          <strong>${formatPrice(price)}</strong>
        </td>
        <td>${product.stock || 0}</td>
        <td>
          ${product.is_bestseller ? '<span class="badge badge-success">Bán chạy</span> ' : ''}
          ${product.is_new ? '<span class="badge badge-success">Mới</span> ' : ''}
          ${product.is_promotion ? `<span class="badge badge-success">KM ${product.promotion_percent}%</span> ` : ''}
        </td>
        <td>${mainImage ? `<img src="${mainImage}" style="max-width: 50px; max-height: 50px;">` : 'N/A'}</td>
        <td>
          <span class="badge ${product.status === 'active' ? 'badge-success' : 'badge-danger'}">
            ${product.status === 'active' ? 'Hoạt động' : 'Tạm dừng'}
          </span>
        </td>
        <td>
          <div class="actions">
            <button class="btn btn-sm btn-edit" onclick="editProduct(${product.id})">Sửa</button>
            <button class="btn btn-sm btn-danger" onclick="deleteProduct(${product.id})">Xóa</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
};

// Format price
const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(price);
};

// Open modal for add/edit
const openProductModal = (product = null) => {
  editingId = product ? product.id : null;
  const modal = document.getElementById('productModal');
  const form = document.getElementById('productForm');
  const modalTitle = document.getElementById('modalTitle');
  
  form.reset();
  document.getElementById('imagesPreview').innerHTML = '';
  document.getElementById('uploadedImages').innerHTML = '';
  uploadedImageUrls = [];
  selectedFiles = [];
  variantCounter = 0;
  document.getElementById('variantsContainer').innerHTML = '';
  
  // Update modal title
  if (modalTitle) {
    modalTitle.textContent = product ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới';
  }
  
  if (product) {
    document.getElementById('productName').value = product.name || '';
    document.getElementById('productSlug').value = product.slug || '';
    document.getElementById('productCategory').value = product.category_id || '';
    document.getElementById('productDescription').value = product.description || '';
    document.getElementById('productPrice').value = product.price || '';
    document.getElementById('productSalePrice').value = product.sale_price || '';
    document.getElementById('productStock').value = product.stock || 0;
    document.getElementById('productImages').value = '';
    document.getElementById('isNew').checked = product.is_new || false;
    document.getElementById('isBestseller').checked = product.is_bestseller || false;
    document.getElementById('isPromotion').checked = product.is_promotion || false;
    document.getElementById('promotionPercent').value = product.promotion_percent || 0;
    document.getElementById('promotionPercent').disabled = !(product.is_promotion || false);
    document.getElementById('productStatus').value = product.status || 'active';
    
    // Load existing images
    let images = [];
    try {
      images = typeof product.images === 'string' ? JSON.parse(product.images) : product.images || [];
    } catch (e) {
      images = [];
    }
    
    if (images.length > 0) {
      uploadedImageUrls = images; // Lưu URLs hiện có
      renderImagePreview(images);
    }
    
    // Load existing variants
    if (product.variants && Array.isArray(product.variants) && product.variants.length > 0) {
      product.variants.forEach(variant => {
        addVariant(variant);
      });
    }
  }
  
  modal.style.display = 'block';
};

// Render image preview
const renderImagePreview = (imageUrls) => {
  const container = document.getElementById('imagesPreview');
  if (!container) return;
  
  container.innerHTML = imageUrls.map((url, index) => `
    <div style="position: relative; display: inline-block; margin: 5px;">
      <img src="${url}" class="image-preview" style="max-width: 150px; max-height: 150px; border-radius: 5px; border: 1px solid #ddd;">
      <button type="button" onclick="removeImage(${index})" style="position: absolute; top: 5px; right: 5px; background: #dc3545; color: white; border: none; border-radius: 50%; width: 25px; height: 25px; cursor: pointer; font-size: 14px; display: flex; align-items: center; justify-content: center;">×</button>
    </div>
  `).join('');
};

// Remove image from preview
const removeImage = (index) => {
  // Đếm số URL hiện có (không phải data URL)
  const existingUrlsCount = uploadedImageUrls.filter(url => !url.startsWith('data:')).length;
  
  if (index < existingUrlsCount) {
    // Xóa URL hiện có
    const realUrls = uploadedImageUrls.filter(url => !url.startsWith('data:'));
    const dataUrls = uploadedImageUrls.filter(url => url.startsWith('data:'));
    realUrls.splice(index, 1);
    uploadedImageUrls = [...realUrls, ...dataUrls];
  } else {
    // Xóa file mới được chọn (data URL)
    const dataUrlIndex = index - existingUrlsCount;
    uploadedImageUrls.splice(index, 1);
    selectedFiles.splice(dataUrlIndex, 1);
  }
  renderImagePreview(uploadedImageUrls);
};

// Close modal
const closeProductModal = () => {
  document.getElementById('productModal').style.display = 'none';
  editingId = null;
  variantCounter = 0;
  uploadedImageUrls = [];
  selectedFiles = [];
  document.getElementById('variantsContainer').innerHTML = '';
  document.getElementById('imagesPreview').innerHTML = '';
  document.getElementById('productImages').value = '';
};

// Variant management functions
const addVariant = (variantData = null) => {
  const container = document.getElementById('variantsContainer');
  const variantId = `variant_${variantCounter++}`;
  
  const variant = variantData || {
    color: '',
    size: '',
    price: '',
    price_sale: '',
    stock: 0,
    sold: 0
  };
  
  const variantHtml = `
    <div class="variant-item" id="${variantId}">
      <div class="variant-item-header">
        <span class="variant-item-title">Biến thể #${variantCounter}</span>
        <button type="button" class="variant-item-remove" onclick="removeVariant('${variantId}')">Xóa</button>
      </div>
      <div class="variant-form-row">
        <div class="variant-form-group">
          <label>Màu sắc</label>
          <input type="text" class="variant-color" placeholder="VD: Đỏ, Xanh, Vàng..." value="${variant.color || ''}">
        </div>
        <div class="variant-form-group">
          <label>Kích thước</label>
          <input type="text" class="variant-size" placeholder="VD: S, M, L, XL..." value="${variant.size || ''}">
        </div>
      </div>
      <div class="variant-form-row">
        <div class="variant-form-group">
          <label>Giá (VND) *</label>
          <input type="number" class="variant-price" step="0.01" placeholder="0" value="${variant.price || ''}" required>
        </div>
        <div class="variant-form-group">
          <label>Giá khuyến mãi (VND)</label>
          <input type="number" class="variant-price-sale" step="0.01" placeholder="0" value="${variant.price_sale || ''}">
        </div>
      </div>
      <div class="variant-form-row">
        <div class="variant-form-group">
          <label>Tồn kho</label>
          <input type="number" class="variant-stock" min="0" placeholder="0" value="${variant.stock || 0}">
        </div>
        <div class="variant-form-group">
          <label>Đã bán</label>
          <input type="number" class="variant-sold" min="0" placeholder="0" value="${variant.sold || 0}">
        </div>
      </div>
    </div>
  `;
  
  container.insertAdjacentHTML('beforeend', variantHtml);
};

const removeVariant = (variantId) => {
  const variantElement = document.getElementById(variantId);
  if (variantElement) {
    variantElement.remove();
  }
};

const getVariantsFromForm = () => {
  const variants = [];
  const variantItems = document.querySelectorAll('.variant-item');
  
  variantItems.forEach(item => {
    const color = item.querySelector('.variant-color')?.value.trim() || null;
    const size = item.querySelector('.variant-size')?.value.trim() || null;
    const price = item.querySelector('.variant-price')?.value;
    const priceSale = item.querySelector('.variant-price-sale')?.value;
    const stock = item.querySelector('.variant-stock')?.value;
    const sold = item.querySelector('.variant-sold')?.value;
    
    // Only add variant if price is provided (required field)
    if (price) {
      variants.push({
        color: color || null,
        size: size || null,
        price: parseFloat(price),
        price_sale: priceSale ? parseFloat(priceSale) : null,
        stock: stock ? parseInt(stock) : 0,
        sold: sold ? parseInt(sold) : 0
      });
    }
  });
  
  return variants;
};

// Save product
const saveProduct = async (e) => {
  e.preventDefault();
  
  try {
    let finalImageUrls = [...uploadedImageUrls];
    
    // Upload new images if any
    if (selectedFiles.length > 0) {
      showAlert('info', 'Đang upload hình ảnh...');
      const uploadResponse = await uploadAPI.uploadMultiple(selectedFiles);
      const newImageUrls = uploadResponse.data.map(file => file.url);
      // Thêm URLs mới vào danh sách (loại bỏ data URLs tạm thời)
      const existingUrls = uploadedImageUrls.filter(url => !url.startsWith('data:'));
      finalImageUrls = [...existingUrls, ...newImageUrls];
    } else {
      // Chỉ lấy URLs thực (không phải data URLs)
      finalImageUrls = uploadedImageUrls.filter(url => !url.startsWith('data:'));
    }
  
    const formData = {
      category_id: parseInt(document.getElementById('productCategory').value),
      name: document.getElementById('productName').value,
      slug: document.getElementById('productSlug').value,
      description: document.getElementById('productDescription').value,
      price: parseFloat(document.getElementById('productPrice').value),
      sale_price: document.getElementById('productSalePrice').value ? parseFloat(document.getElementById('productSalePrice').value) : null,
      stock: parseInt(document.getElementById('productStock').value) || 0,
      images: finalImageUrls,
      is_new: document.getElementById('isNew').checked,
      is_bestseller: document.getElementById('isBestseller').checked,
      is_promotion: document.getElementById('isPromotion').checked,
      promotion_percent: document.getElementById('isPromotion').checked ? parseInt(document.getElementById('promotionPercent').value) || 0 : 0,
      status: document.getElementById('productStatus').value,
      variants: getVariantsFromForm()
    };
    
    if (editingId) {
      await productsAPI.update(editingId, formData);
      showAlert('success', 'Cập nhật sản phẩm thành công!');
    } else {
      await productsAPI.create(formData);
      showAlert('success', 'Tạo sản phẩm thành công!');
    }
    
    closeProductModal();
    loadProducts();
  } catch (error) {
    showAlert('error', error.message);
  }
};

// Edit product
const editProduct = async (id) => {
  try {
    const response = await productsAPI.getById(id);
    openProductModal(response.data);
  } catch (error) {
    showAlert('error', error.message);
  }
};

// Delete product
const deleteProduct = async (id) => {
  if (!confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
    return;
  }
  
  try {
    await productsAPI.delete(id);
    showAlert('success', 'Xóa sản phẩm thành công!');
    loadProducts();
  } catch (error) {
    showAlert('error', error.message);
  }
};

// Show alert
const showAlert = (type, message) => {
  const alertDiv = document.getElementById('alert');
  let alertClass = 'alert-success';
  if (type === 'error') {
    alertClass = 'alert-danger';
  } else if (type === 'info') {
    alertClass = 'alert-info';
  }
  alertDiv.className = `alert ${alertClass}`;
  alertDiv.textContent = message;
  alertDiv.style.display = 'block';
  
  setTimeout(() => {
    alertDiv.style.display = 'none';
  }, type === 'info' ? 5000 : 3000);
};

// Preview selected images before upload
document.getElementById('productImages')?.addEventListener('change', (e) => {
  const files = e.target.files;
  if (files && files.length > 0) {
    const fileArray = Array.from(files);
    selectedFiles = [...selectedFiles, ...fileArray];
    
    fileArray.forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          uploadedImageUrls.push(e.target.result); // Dùng data URL để preview
          renderImagePreview(uploadedImageUrls);
        };
        reader.readAsDataURL(file);
      }
    });
  }
});

// Auto generate slug from name
document.getElementById('productName')?.addEventListener('input', (e) => {
  if (!editingId) {
    const slug = e.target.value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    document.getElementById('productSlug').value = slug;
  }
});

// Toggle promotion percent input
document.getElementById('isPromotion')?.addEventListener('change', (e) => {
  const percentInput = document.getElementById('promotionPercent');
  if (percentInput) {
    percentInput.disabled = !e.target.checked;
  }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  loadCategories();
  loadProducts();
  
  // Close modal when clicking outside
  window.onclick = (event) => {
    const modal = document.getElementById('productModal');
    if (event.target === modal) {
      closeProductModal();
    }
  };
});

