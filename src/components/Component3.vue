<template>
  <div :class="$style.div">
    <div :class="$style.div1" />
    <div :class="$style.div2" />
  </div>
</template>
<script lang="ts">
  import { defineComponent } from "vue";

  export default defineComponent({
    name: "Component3",
  });
</script>
<style module>
  .div1 {
    height: 100%;
    width: 100%;
    position: absolute;
    margin: 0 !important;
    top: 0px;
    right: 0px;
    bottom: 0px;
    left: 0px;
    border-radius: var(--br-11xs);
    background-color: var(--color-gray-400);
    z-index: 0;
  }
  .div2 {
    height: 137.6px;
    width: 2px;
    position: relative;
    border-radius: var(--br-12xs);
    background-color: var(--color-gray-100);
    z-index: 1;
  }
  .div {
    flex: 1;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-39xl-9) var(--padding-12xs) var(--padding-40xl);
    position: relative;
  }
</style>
