<script setup>
import { ref, watch, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import BaseModal from './ui/BaseModal.vue'
import BaseInput from './ui/BaseInput.vue'
import BaseButton from './ui/BaseButton.vue'

const props = defineProps({
  show: Boolean,
  productToEdit: Object
})
const emit = defineEmits(['close', 'add', 'update'])

const { t } = useI18n()
const form = ref({
  name: '',
  price: '',
  image: null,
  imagePreview: ''
})

const isEditing = computed(() => !!props.productToEdit)

watch(() => props.productToEdit, (newVal) => {
  if (newVal) {
    form.value = {
      name: newVal.name,
      price: newVal.price,
      image: newVal.image,
      imagePreview: newVal.image
    }
  } else {
    form.value = { name: '', price: '', image: null, imagePreview: '' }
  }
}, { immediate: true })

const handleFileChange = (event) => {
  const file = event.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      form.value.imagePreview = e.target.result
      form.value.image = e.target.result // Store base64 string
    }
    reader.readAsDataURL(file)
  }
}

const handleSubmit = () => {
  if (form.value.name && form.value.price) {
    const productData = {
      name: form.value.name,
      price: Number(form.value.price),
      image: form.value.image || 'https://via.placeholder.com/150'
    }

    if (isEditing.value) {
      emit('update', { ...props.productToEdit, ...productData })
    } else {
      emit('add', productData)
    }
    
    // Reset form
    form.value = { name: '', price: '', image: null, imagePreview: '' }
    emit('close')
  }
}
</script>

<template>
  <BaseModal :show="show" :title="isEditing ? t('product.edit_product') : t('product.add_product')" @close="$emit('close')">
    <form @submit.prevent="handleSubmit">
      <BaseInput v-model="form.name" :label="t('product.name')" required />
      <BaseInput v-model="form.price" :label="t('product.price')" type="number" required />
      
      <div class="file-input-group">
        <label>{{ t('product.product_image') }}</label>
        <input type="file" @change="handleFileChange" accept="image/*" class="file-control" />
        <div v-if="form.imagePreview" class="preview-container">
          <img :src="form.imagePreview" :alt="t('product.preview')" class="img-preview" />
        </div>
      </div>
      
      <div class="actions">
        <BaseButton type="button" variant="secondary" @click="$emit('close')">{{ t('common.cancel') }}</BaseButton>
        <BaseButton type="submit">{{ isEditing ? t('common.save') : t('product.add_product') }}</BaseButton>
      </div>
    </form>
  </BaseModal>
</template>

<style scoped>
.file-input-group {
  margin-bottom: 1rem;
}
.file-input-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: var(--text-color);
  font-size: 0.9rem;
}
.file-control {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid rgba(0,0,0,0.1);
  border-radius: 0.75rem;
  background: rgba(255, 255, 255, 0.8);
}
.preview-container {
  margin-top: 1rem;
  text-align: center;
}
.img-preview {
  max-width: 100%;
  max-height: 200px;
  border-radius: 0.5rem;
  border: 1px solid rgba(0,0,0,0.1);
}
.actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1.5rem;
}
</style>
