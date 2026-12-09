<script setup>
import FatherComponent from "./components/FatherComponent.vue";
import Formulario from "./components/Formulario.vue";
import HeaderNav from "./components/HeaderNav.vue";
import HelloWorld from "./components/HelloWorld.vue";
import { RouterView } from "vue-router";
</script>

<template>
  <!-- <HelloWorld /> -->
  <!-- <FatherComponent /> -->
  <!-- <Formulario /> -->
  <HeaderNav />
  <RouterView />
</template>
