let sliders = [];
let editingId = null;

// Load sliders
const loadSliders = async () => {
  try {
    const response = await slidersAPI.getAll();
    sliders = response.data;
    renderSliders();
  } catch (error) {
    showAlert('error', error.message);
  }
};

// Render sliders table
const renderSliders = () => {
  const tbody = document.getElementById('slidersTableBody');
  
  if (sliders.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 40px;">Chưa có slider nào</td></tr>';
    return;
  }
  
  tbody.innerHTML = sliders.map(slider => `
    <tr>
      <td>${slider.id}</td>
      <td>${slider.title || 'N/A'}</td>
      <td>
        ${slider.image ? `<img src="${slider.image}" style="max-width: 150px; max-height: 80px; object-fit: cover;">` : 'N/A'}
      </td>
      <td>${slider.link || 'N/A'}</td>
      <td>${slider.order_index || 0}</td>
      <td>
        <span class="badge ${slider.status === 'active' ? 'badge-success' : 'badge-danger'}">
          ${slider.status === 'active' ? 'Hoạt động' : 'Tạm dừng'}
        </span>
      </td>
      <td>
        <div class="actions">
          <button class="btn btn-sm btn-edit" onclick="editSlider(${slider.id})">Sửa</button>
          <button class="btn btn-sm btn-danger" onclick="deleteSlider(${slider.id})">Xóa</button>
        </div>
      </td>
    </tr>
  `).join('');
};

// Open modal for add/edit
const openSliderModal = (slider = null) => {
  editingId = slider ? slider.id : null;
  const modal = document.getElementById('sliderModal');
  const form = document.getElementById('sliderForm');
  
  form.reset();
  document.getElementById('imagePreview').style.display = 'none';
  
  if (slider) {
    document.getElementById('sliderTitle').value = slider.title || '';
    document.getElementById('sliderImage').value = slider.image || '';
    document.getElementById('sliderLink').value = slider.link || '';
    document.getElementById('sliderOrder').value = slider.order_index || 0;
    document.getElementById('sliderStatus').value = slider.status || 'active';
    
    if (slider.image) {
      document.getElementById('imagePreview').src = slider.image;
      document.getElementById('imagePreview').style.display = 'block';
    }
  }
  
  modal.style.display = 'block';
};

// Close modal
const closeSliderModal = () => {
  document.getElementById('sliderModal').style.display = 'none';
  editingId = null;
};

// Save slider
const saveSlider = async (e) => {
  e.preventDefault();
  
  const formData = {
    title: document.getElementById('sliderTitle').value,
    image: document.getElementById('sliderImage').value,
    link: document.getElementById('sliderLink').value,
    order_index: parseInt(document.getElementById('sliderOrder').value) || 0,
    status: document.getElementById('sliderStatus').value
  };
  
  try {
    if (editingId) {
      await slidersAPI.update(editingId, formData);
      showAlert('success', 'Cập nhật slider thành công!');
    } else {
      await slidersAPI.create(formData);
      showAlert('success', 'Tạo slider thành công!');
    }
    
    closeSliderModal();
    loadSliders();
  } catch (error) {
    showAlert('error', error.message);
  }
};

// Edit slider
const editSlider = async (id) => {
  try {
    const response = await slidersAPI.getById(id);
    openSliderModal(response.data);
  } catch (error) {
    showAlert('error', error.message);
  }
};

// Delete slider
const deleteSlider = async (id) => {
  if (!confirm('Bạn có chắc chắn muốn xóa slider này?')) {
    return;
  }
  
  try {
    await slidersAPI.delete(id);
    showAlert('success', 'Xóa slider thành công!');
    loadSliders();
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
document.getElementById('sliderImage')?.addEventListener('input', (e) => {
  const preview = document.getElementById('imagePreview');
  if (e.target.value) {
    preview.src = e.target.value;
    preview.style.display = 'block';
  } else {
    preview.style.display = 'none';
  }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  loadSliders();
  
  // Close modal when clicking outside
  window.onclick = (event) => {
    const modal = document.getElementById('sliderModal');
    if (event.target === modal) {
      closeSliderModal();
    }
  };
});

