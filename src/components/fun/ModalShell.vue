<template>
  <Teleport to="body">
    <div
      class="shell-backdrop"
      @mousedown.self="!persistent && $emit('close')"
    >
      <div
        ref="panel"
        class="shell-panel"
        role="dialog"
        aria-modal="true"
        tabindex="-1"
        @keydown.esc.stop="$emit('close')"
      >
        <header class="shell-header">
          <div class="min-w-0 flex-1">
            <slot name="header" />
          </div>
          <button
            type="button"
            class="shell-close"
            aria-label="Fermer / Close"
            @click="$emit('close')"
          >
            <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>

        <div class="shell-body"><slot name="body" /><slot /></div>

        <footer v-if="$slots.footer" class="shell-footer"><slot name="footer" /></footer>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";

defineProps({ persistent: { type: Boolean, default: false } });
defineEmits(["close"]);

const panel = ref(null);
let precedent = null;
let overflowAvant = "";

onMounted(() => {
  precedent = document.activeElement;
  overflowAvant = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  panel.value?.focus();
});
onBeforeUnmount(() => {
  document.body.style.overflow = overflowAvant;
  precedent?.focus?.();
});
</script>

<style scoped>
.shell-backdrop {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem;
  background: rgb(8 15 35 / 0.55);
  backdrop-filter: blur(6px);
  animation: shell-fade 0.2s ease-out;
}
.shell-panel {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 34rem;
  max-height: calc(100dvh - 1.5rem);
  overflow: hidden;
  border-radius: 1.25rem;
  background: #fff;
  color: #1e293b;
  box-shadow: 0 25px 60px rgb(0 0 0 / 0.4), 0 0 0 1px rgb(255 255 255 / 0.08);
  outline: none;
  animation: shell-pop 0.28s cubic-bezier(0.2, 0.9, 0.3, 1.2);
}
.shell-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 0.75rem 0.75rem 1.25rem;
  border-bottom: 1px solid #eef2f7;
  background: linear-gradient(135deg, #f0fdf4, #eff6ff 55%, #faf5ff);
}
.shell-close {
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  flex: none;
  border-radius: 9999px;
  color: #64748b;
  background: rgb(255 255 255 / 0.8);
  transition: 0.15s;
}
.shell-close:hover { background: #fee2e2; color: #dc2626; }
.shell-close:focus-visible { outline: 2px solid #3b82f6; outline-offset: 2px; }
.shell-body {
  flex: 1;
  overflow-y: auto;
  padding: 1rem 1.25rem;
}
.shell-footer {
  padding: 0.75rem 1.25rem 1rem;
  border-top: 1px solid #eef2f7;
}
@keyframes shell-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes shell-pop {
  from { opacity: 0; transform: translateY(14px) scale(0.95); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .shell-backdrop, .shell-panel { animation: none; }
}
</style>
