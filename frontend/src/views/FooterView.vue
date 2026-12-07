<script lang="ts" setup>
import config from '@/misc/config'
</script>

<template>
  <footer class="container-fluid small fst-italic text-center">
    <font-awesome-icon icon="magic" /> Invoked from the magic kingdom by
    <a href="https://github.com/mp3000mp/auto-entreprise">
      mp3000
      <font-awesome-icon icon="hand-sparkles" />
    </a>
    <div>Version: {{ config.version }}</div>
  </footer>
</template>
