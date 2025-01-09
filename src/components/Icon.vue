<template>
  <div :class="$style.icon">
    <div :class="$style.div" />
    <img :class="$style.icon1" alt="" src="/-8.svg" />
  </div>
</template>
<script lang="ts">
  import { defineComponent } from "vue";

  export default defineComponent({
    name: "Icon",
  });
</script>
<style module>
  .div {
    position: absolute;
    height: 100%;
    width: 100%;
    top: 0%;
    right: 0%;
    bottom: 0%;
    left: 0%;
  }
  .icon1 {
    position: absolute;
    height: 32.5%;
    width: 62.5%;
    top: 35.63%;
    right: 18.75%;
    bottom: 31.88%;
    left: 18.75%;
    max-width: 100%;
    overflow: hidden;
    max-height: 100%;
  }
  .icon {
    width: 16px;
    height: 16px;
    position: relative;
  }
</style>
