<template>
  <div :class="$style.privacy">
    <button :class="$style.privacyOptions">
      <div :class="$style.div">{{prop}}</div>
      <img :class="$style.icon" alt="" :src="prop1" />
      <div :class="$style.div1">{{prop2}}</div>
    </button>
  </div>
</template>
<script lang="ts">
  import { defineComponent } from "vue";

  export default defineComponent({
    name: "Privacy",
    props: {
      prop: { type: String },
      prop1: { type: String },
      prop2: { type: String },
    },
  });
</script>
<style module>
  .div {
    position: relative;
    font-size: var(--font-size-sm);
    font-family: var(--font-abel);
    color: var(--color-darkgray);
    text-align: left;
    display: inline-block;
    min-width: 57px;
    z-index: 1;
  }
  .icon {
    align-self: stretch;
    height: 1px;
    position: relative;
    border-radius: var(--br-9xs);
    max-width: 100%;
    overflow: hidden;
    flex-shrink: 0;
    z-index: 1;
  }
  .div1 {
    position: relative;
    font-size: var(--font-size-xs);
    font-family: var(--font-abel);
    color: var(--color-gray-100);
    text-align: left;
    display: inline-block;
    min-width: 49px;
    z-index: 1;
  }
  .privacyOptions {
    cursor: pointer;
    border: none;
    padding: 0;
    background-color: transparent;
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-smi);
  }
  .privacy {
    align-self: stretch;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0px var(--padding-5xs);
  }
</style>
