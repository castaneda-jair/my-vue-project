<script setup>
import { ref, watch, watchEffect } from "vue";
import ChildComponent from "./ChildComponent.vue";

const myName = ref("");

const recibiendoDatoDelHijo = ref(0);
const handleMessage = (elEventoValue, VariableDeAqui) => {
  myName.value = VariableDeAqui;
  if (elEventoValue) recibiendoDatoDelHijo.value = elEventoValue;
};

// watch(
//   myName,
//   () => {
//     console.log("esta variable cambio" + myName.value);
//   },
//   { immediate: true },
// );

watchEffect(() => {
  // Aqui detecta sin agregarlo como watch([reactive object, fn, opts?])
  console.log("esta variable cambio" + myName.value);
});
</script>

<template>
  <input type="text" v-model="myName" />
  <ChildComponent
    :message="myName"
    v-on:send-message="handleMessage($event, 'Suna')"
  >
    <h4>
      Insertando texto en el <code>&lt;slot&gt;&lt;/slot&gt;</code> del hijo
    </h4>
    <template v-slot:top>
      <h1>Slot para top</h1>
    </template>
    <template v-slot:bottom>
      <h1>Slot para bottom</h1>
    </template>
  </ChildComponent>

  <h1>Last count: {{ recibiendoDatoDelHijo }}</h1>
</template>
