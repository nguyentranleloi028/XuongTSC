let categories = [];
let editingId = null;

// Load categories
const loadCategories = async () => {
  try {
    const response = await categoriesAPI.getAll();
    categories = response.data;
    renderCategories();
  } catch (error) {
    showAlert('error', error.message);
  }
};

// Render categories table
const renderCategories = () => {
  const tbody = document.getElementById('categoriesTableBody');
  
  if (categories.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 40px;">Chưa có danh mục nào</td></tr>';
    return;
  }
  
  tbody.innerHTML = categories.map(category => `
    <tr>
      <td>${category.id}</td>
      <td>${category.name}</td>
      <td>${category.slug}</td>
      <td>
        ${category.is_hot ? '<span class="badge badge-success">Hot</span>' : ''}
        <span class="badge ${category.status === 'active' ? 'badge-success' : 'badge-danger'}">
          ${category.status === 'active' ? 'Hoạt động' : 'Tạm dừng'}
        </span>
      </td>
      <td>${category.image ? '<img src="' + category.image + '" style="max-width: 50px; max-height: 50px;">' : 'N/A'}</td>
      <td>
        <div class="actions">
          <button class="btn btn-sm btn-edit" onclick="editCategory(${category.id})">Sửa</button>
          <button class="btn btn-sm btn-danger" onclick="deleteCategory(${category.id})">Xóa</button>
        </div>
      </td>
    </tr>
  `).join('');
};

// Open modal for add/edit
const openCategoryModal = (category = null) => {
  editingId = category ? category.id : null;
  const modal = document.getElementById('categoryModal');
  const form = document.getElementById('categoryForm');
  
  form.reset();
  document.getElementById('imagePreview').style.display = 'none';
  
  if (category) {
    document.getElementById('categoryName').value = category.name || '';
    document.getElementById('categorySlug').value = category.slug || '';
    document.getElementById('categoryDescription').value = category.description || '';
    document.getElementById('categoryImage').value = category.image || '';
    document.getElementById('isHot').checked = category.is_hot || false;
    document.getElementById('categoryStatus').value = category.status || 'active';
    
    if (category.image) {
      document.getElementById('imagePreview').src = category.image;
      document.getElementById('imagePreview').style.display = 'block';
    }
  }
  
  modal.style.display = 'block';
};

// Close modal
const closeCategoryModal = () => {
  document.getElementById('categoryModal').style.display = 'none';
  editingId = null;
};

// Save category
const saveCategory = async (e) => {
  e.preventDefault();
  
  const formData = {
    name: document.getElementById('categoryName').value,
    slug: document.getElementById('categorySlug').value,
    description: document.getElementById('categoryDescription').value,
    image: document.getElementById('categoryImage').value,
    is_hot: document.getElementById('isHot').checked,
    status: document.getElementById('categoryStatus').value
  };
  
  try {
    if (editingId) {
      await categoriesAPI.update(editingId, formData);
      showAlert('success', 'Cập nhật danh mục thành công!');
    } else {
      await categoriesAPI.create(formData);
      showAlert('success', 'Tạo danh mục thành công!');
    }
    
    closeCategoryModal();
    loadCategories();
  } catch (error) {
    showAlert('error', error.message);
  }
};

// Edit category
const editCategory = async (id) => {
  try {
    const response = await categoriesAPI.getById(id);
    openCategoryModal(response.data);
  } catch (error) {
    showAlert('error', error.message);
  }
};

// Delete category
const deleteCategory = async (id) => {
  if (!confirm('Bạn có chắc chắn muốn xóa danh mục này?')) {
    return;
  }
  
  try {
    await categoriesAPI.delete(id);
    showAlert('success', 'Xóa danh mục thành công!');
    loadCategories();
  } catch (error) {
    showAlert('error', error.message);
  }
};

// Show alert
const showAlert = (type, message) => {
  const alertDiv = document.getElementById('alert');
  alertDiv.className = `alert alert-${type === 'error' ? 'danger' : 'success'}`;
  alertDiv.textContent = message;
  alertDiv.style.display = 'block';
  
  setTimeout(() => {
    alertDiv.style.display = 'none';
  }, 3000);
};

// Preview image
document.getElementById('categoryImage')?.addEventListener('input', (e) => {
  const preview = document.getElementById('imagePreview');
  if (e.target.value) {
    preview.src = e.target.value;
    preview.style.display = 'block';
  } else {
    preview.style.display = 'none';
  }
});

// Auto generate slug from name
document.getElementById('categoryName')?.addEventListener('input', (e) => {
  if (!editingId) {
    const slug = e.target.value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    document.getElementById('categorySlug').value = slug;
  }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  loadCategories();
  
  // Close modal when clicking outside
  window.onclick = (event) => {
    const modal = document.getElementById('categoryModal');
    if (event.target === modal) {
      closeCategoryModal();
    }
  };
});

