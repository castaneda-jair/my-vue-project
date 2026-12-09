<script setup>
import { ref } from "vue";
import { useCharacterStore } from "../store/character.store";

const name = "Ariku!";
const number = ref(0);
const myId = "ariku-1";

const myCondition = ref(true);
const myShowCat = ref(false);
const someValue = ref("fubuki");

// const characters = ["yuzuha", "alice", "yufufu", "yixuan", "miyabi"];

const { characters } = useCharacterStore();

const less = () => {
  if (number.value <= 0) return;
  number.value--;
};

const changeColor = () => {
  myCondition.value = !myCondition.value;
};

const showCat = () => {
  myShowCat.value = !myShowCat.value;
};

setInterval(() => {
  number.value++;
}, 1000);
</script>

<template>
  <div>
    <h1 v-bind:id="myId" class="title">Hola {{ name }}</h1>
    <p>Number: {{ number }}</p>
    <button v-on:click="less()">Less</button>
  </div>
  <div>
    <!-- 
    El v-bind es una directiva para darle valor de forma reactiva a los HTML
     <input type="text" v-bind:value="someValue" /> 
     -->

    <!-- 
        v-model hace esto internamente
            <input
          v-bind:value="someValue"
          v-on:input="someValue = $event.target.value"
        />  -->
    <input type="text" v-model="someValue" />
    <h2>{{ someValue }}</h2>
  </div>

  <div>
    <!-- <h1 v-bind:class="myCondition ? 'wa' : 'wa2'">awawawawa</h1> -->
    <h1 v-bind:class="{ wa: myCondition, wa2: myCondition }">awawawawa</h1>

    <button v-on:click="changeColor()">Change color</button>
  </div>

  <div>
    <h2>lets the show beign</h2>
    <button @click="showCat">
      {{ myShowCat ? "Hide it!" : "Show it!" }}
    </button>
    <img
      v-if="myShowCat"
      src="https://media.tenor.com/seb9u6XpvmkAAAAj/furinyaa-furina.gif"
      alt="cat furina"
    />
    <h1 v-else-if="!myShowCat">Where its</h1>
    <p v-else>Hiii</p>
  </div>

  <div>
    <ul>
      Characters:

      <li v-for="(c, index) in characters" :key="c.name">
        {{ index + 1 }} - {{ c.name }}
      </li>
    </ul>
  </div>
</template>

<style>
.title {
  background-color: red;
}

.wa {
  color: aquamarine;
}
.wa2 {
  color: purple;
}

div {
  padding: 25px;
  display: flex;
  flex-direction: column;
  gap: 25px;
}

img {
  height: 250px;
  width: 250px;
  align-self: center;
}
</style>
