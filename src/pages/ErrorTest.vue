<template>
  <div>Error Test Page</div>
</template>

<script setup lang="ts">
throw new Error('Manual Error Triggered for Boundary Testing')
</script>
