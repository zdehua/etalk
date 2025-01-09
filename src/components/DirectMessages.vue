<template>
  <div :class="$style.directMessages" :style="directMessagesStyle">
    <div :class="$style.div" :style="div3Style">{{prop}}</div>
    <Component2 prop="屏蔽" />
  </div>
</template>
<script lang="ts">
  import { defineComponent } from "vue";
  import type * as CSS from "csstype";
  import Component2 from "./Component2.vue";

  export default defineComponent({
    name: "DirectMessages",
    components: { Component2 },
    props: {
      prop: { type: String },
      directMessagesAlignSelf: { type: String },
      directMessagesFlex: { type: String },
      directMessagesMinWidth: {
        type: [Object, Array, String, Number, Boolean],
      },
      divDisplay: { type: String },
      divMinWidth: { type: [Object, Array, String, Number, Boolean] },
    },
    computed: {
      directMessagesStyle(): CSS.Properties {
        return {
          alignSelf: this.directMessagesAlignSelf,
          flex: this.directMessagesFlex,
          minWidth: this.directMessagesMinWidth,
        };
      },
      div3Style(): CSS.Properties {
        return {
          display: this.divDisplay,
          minWidth: this.divMinWidth,
        };
      },
    },
  });
</script>
<style module>
  .div {
    position: relative;
    z-index: 1;
  }
  .directMessages {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-sm);
    text-align: left;
    font-size: var(--font-size-xs);
    color: var(--color-darkgray);
    font-family: var(--font-abel);
  }
</style>
