<script setup>
import { computed } from "vue";

// Recibir props
const { message } = defineProps({
  message: String,
});

// Emitir desde aqui al que lo llama
const lengthMessage = computed(() => message.length);
// Declaro eventos para enviar al padre
const emit = defineEmits(["sendMessage"]);

const send = () => {
  emit("sendMessage", lengthMessage.value);
};
</script>

<template>
  <h1>Hola, llegó este mensaje</h1>
  <p>{{ message }}</p>
  <hr />
  <p>Length: {{ lengthMessage }}</p>

  <button @click="send">Send length</button>

  <slot></slot>
  <slot name="top"></slot>
  <slot name="bottom"></slot>
</template>

<style></style>
