<script setup>
import { RouterLink } from "vue-router";

const navs = [
  { name: "Home", path: "/" },
  { name: "Character", path: "/character" },
  { name: "Content", path: "/content" },
];
</script>

<template>
  <nav>
    <ul>
      <li v-for="link in navs" :key="link.name">
        <RouterLink :to="link.path">
          {{ link.name }}
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>
