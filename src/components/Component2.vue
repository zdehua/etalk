<template>
  <div :class="$style.div" :style="div1Style">
    <div :class="$style.div1" />
    <div :class="$style.div2" :style="div2Style">{{prop}}</div>
    <div :class="$style.iconWrapper"><Icon /></div>
  </div>
</template>
<script lang="ts">
  import { defineComponent } from "vue";
  import type * as CSS from "csstype";
  import Icon from "./Icon.vue";

  export default defineComponent({
    name: "Component2",
    components: { Icon },
    props: {
      prop: { type: String },
      divPosition: { type: String },
      divGap: { type: String },
      divTop: { type: [Object, Array, String, Number, Boolean] },
      divLeft: { type: [Object, Array, String, Number, Boolean] },
      divWidth: { type: [Object, Array, String, Number, Boolean] },
      divWidth1: { type: [Object, Array, String, Number, Boolean] },
      divAlignSelf: { type: String },
      divMinWidth: { type: [Object, Array, String, Number, Boolean] },
    },
    computed: {
      div1Style(): CSS.Properties {
        return {
          position: this.divPosition,
          gap: this.divGap,
          top: this.divTop,
          left: this.divLeft,
          width: this.divWidth,
          alignSelf: this.divAlignSelf,
        };
      },
      div2Style(): CSS.Properties {
        return {
          width: this.divWidth1,
          minWidth: this.divMinWidth,
        };
      },
    },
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
    border-radius: var(--br-5xs);
    background-color: var(--color-gray-200);
    z-index: 0;
  }
  .div2 {
    position: relative;
    display: inline-block;
    min-width: 33px;
    z-index: 3;
  }
  .iconWrapper {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-10xs) 0px 0px;
    z-index: 2;
  }
  .div {
    align-self: stretch;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
    padding: var(--padding-4xs) var(--padding-2xs) var(--padding-xs)
      var(--padding-base);
    position: relative;
    gap: var(--gap-xl);
    z-index: 1;
    text-align: left;
    font-size: var(--font-size-base);
    color: var(--color-white);
    font-family: var(--font-abeezee);
  }
</style>
