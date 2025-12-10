<script setup lang="ts">

interface Props {
  variant?: 'flat' | 'text' | 'elevated' | 'tonal' | 'outlined' | 'plain';
  color?: string;
  label: string;
}

withDefaults(defineProps<Props>(), {
  variant: 'flat',
  color: 'primary'
});
</script>

<template>
  <v-btn
    :color="color"
    :variant="variant"
    class="ahi-ui-kit-btn text-none" 
    rounded="lg" 
  >
    <slot>{{ label }}</slot>
  </v-btn>
</template>

<style scoped>
.ahi-ui-kit-btn {
  font-weight: 600;
  letter-spacing: 0.5px;
}
</style>