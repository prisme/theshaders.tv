<script setup lang="ts">
const props = defineProps<{ error: { statusCode?: number; statusMessage?: string } }>();
const { t } = useI18n();
const localePath = useLocalePath();
function goHome() {
  clearError({ redirect: localePath("/") });
}
</script>

<template>
  <main class="page err">
    <p class="eyebrow">{{ error.statusCode || 404 }}</p>
    <h1>{{ t("notFound.title") }}</h1>
    <p><a class="link-underline" href="/" @click.prevent="goHome">{{ t("notFound.back") }}</a></p>
  </main>
</template>

<style scoped>
.err {
  display: flex;
  flex-direction: column;
  justify-content: center;
}
</style>
