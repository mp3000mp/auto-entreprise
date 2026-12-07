<script setup lang="ts">
import BootstrapModal from '@/components/BootstrapModal.vue'
import Mp3000Button from '@/components/Mp3000Button.vue'

/**
 * A form in a modal: title, fields in the default slot, and the footer every form shares (error,
 * Annuler, Valider). The form keeps its own validation and store calls: it handles `submit`, and
 * closes on `cancel` (Annuler, Escape or the cross). While `isSubmitting`, the fields are disabled
 * here, except date fields: the picker greys and locks itself only through its own `disabled`.
 */
const emit = defineEmits<{ submit: []; cancel: [] }>()

withDefaults(
  defineProps<{
    title: string
    isShowing: boolean
    isSubmitting?: boolean
    /** Loader in place of the form, while the edited item is fetched. */
    isLoading?: boolean
    /** Message of the last failed validation, shown in the footer. */
    error?: string
    /** Above another modal (the default is Bootstrap's 1055). */
    zIndex?: number
  }>(),
  {
    isSubmitting: false,
    isLoading: false,
    error: '',
    zIndex: undefined
  }
)
</script>

<template>
  <bootstrap-modal
    :is-showing="isShowing"
    :is-loading="isLoading"
    :z-index="zIndex"
    @stop-showing="emit('cancel')"
  >
    <template v-slot:header>
      <h5>{{ title }}</h5>
    </template>
    <template v-slot:body>
      <!-- disables every native field of the form while it is sent; Bootstrap draws a fieldset
           with no border, padding nor margin, and greys its fields as if each were disabled -->
      <fieldset :disabled="isSubmitting">
        <slot></slot>
      </fieldset>
    </template>
    <template v-slot:footer>
      <span class="text-danger">{{ error }}</span>
      <mp3000-button
        @click.prevent="emit('cancel')"
        class="btn-outline-primary"
        :disabled="isSubmitting"
        label="Annuler"
      />
      <mp3000-button
        @click.prevent="emit('submit')"
        :is-loading="isSubmitting"
        class="btn-primary"
        label="Valider"
      />
    </template>
  </bootstrap-modal>
</template>
