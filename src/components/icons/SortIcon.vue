<template>
  <!-- Показываем стрелку "вверх" (asc) -->
  <svg
    v-if="direction === 'asc'"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke-width="1.5"
    stroke="currentColor"
    class="w-4 h-4"
  >
    <path
      stroke-linecap="round"
      stroke-linejoin="round"
      d="m4.5 15.75 7.5-7.5 7.5 7.5"
    />
  </svg>
  <!-- Показываем стрелку "вниз" (desc) -->
  <svg
    v-else
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke-width="1.5"
    stroke="currentColor"
    class="w-4 h-4"
  >
    <path
      stroke-linecap="round"
      stroke-linejoin="round"
      d="m19.5 8.25-7.5 7.5-7.5-7.5"
    />
  </svg>
</template>

<script setup>
defineProps({
  // Направление сортировки, которое будет определять, какую иконку показать
  direction: {
    type: String,
    required: true,
    validator: (value) => ['asc', 'desc'].includes(value),
  },
})
</script>
