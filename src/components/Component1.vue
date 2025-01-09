<template>
  <div :class="$style.div" :style="divStyle">
    <img :class="$style.icon" loading="lazy" alt="" :src="prop" />
    <div :class="$style.bt" :style="bTStyle">{{bT}}</div>
  </div>
</template>
<script lang="ts">
  import { defineComponent } from "vue";
  import type * as CSS from "csstype";

  export default defineComponent({
    name: "Component1",
    props: {
      prop: { type: String },
      bT: { type: String },
      divWidth: { type: [Object, Array, String, Number, Boolean] },
      bTWidth: { type: [Object, Array, String, Number, Boolean] },
      bTFlex: { type: String },
      bTMinWidth: { type: [Object, Array, String, Number, Boolean] },
    },
    computed: {
      divStyle(): CSS.Properties {
        return {
          width: this.divWidth,
        };
      },
      bTStyle(): CSS.Properties {
        return {
          width: this.bTWidth,
          flex: this.bTFlex,
          minWidth: this.bTMinWidth,
        };
      },
    },
  });
</script>
<style module>
  .icon {
    height: 100%;
    width: 100%;
    position: absolute;
    margin: 0 !important;
    top: 0px;
    right: 0px;
    bottom: 0px;
    left: 0px;
    border-radius: var(--br-9xs);
    max-width: 100%;
    overflow: hidden;
    max-height: 100%;
    z-index: 0;
  }
  .bt {
    flex: 1;
    position: relative;
    display: inline-block;
    min-width: 85px;
    z-index: 1;
  }
  .div {
    width: 105px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-9xs) var(--padding-3xs) var(--padding-6xs);
    box-sizing: border-box;
    position: relative;
    text-align: center;
    font-size: var(--font-size-sm);
    color: var(--color-white);
    font-family: var(--font-abhaya-libre);
  }
</style>
