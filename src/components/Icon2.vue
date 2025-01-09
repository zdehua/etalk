<template>
  <div :class="$style.icon">
    <div :class="$style.div">
      <div :class="$style.div">
        <div :class="$style.div2" />
        <div :class="$style.div3" />
      </div>
    </div>
  </div>
</template>
<script lang="ts">
  import { defineComponent } from "vue";

  export default defineComponent({
    name: "Icon2",
  });
</script>
<style module>
  .div2 {
    position: absolute;
    height: 100%;
    width: 100%;
    top: 0%;
    right: 0%;
    bottom: 0%;
    left: 0%;
    border-radius: var(--br-3xs);
    background-color: var(--color-royalblue);
  }
  .div3 {
    position: absolute;
    height: 80%;
    width: 40.5%;
    top: 10%;
    right: 5%;
    bottom: 10%;
    left: 54.5%;
    border-radius: 50%;
    background-color: var(--color-white);
    z-index: 1;
  }
  .div {
    position: absolute;
    height: 100%;
    width: 100%;
    top: 0%;
    right: 0%;
    bottom: 0%;
    left: 0%;
  }
  .icon {
    width: 40px;
    height: 20px;
    position: relative;
    z-index: 2;
  }
</style>
