<template>
  <div :class="$style.account">
    <img :class="$style.icon" alt="" src="/1.svg" />
    <img :class="$style.hoverIcon" alt="" src="/hover@2x.png" />
    <div :class="$style.settings">
      <div :class="$style.accountSetting">
        <div :class="$style.div">账号设置</div>
      </div>
      <div :class="$style.settingOptions">
        <div :class="$style.div1" />
        <div :class="$style.div2">个人资料</div>
      </div>
      <Privacy prop="隐私设置" prop1="/-1.svg" prop2="应用设置" />
      <div :class="$style.settingOptions1">
        <div :class="$style.div3" />
        <div :class="$style.div2">语音设置</div>
      </div>
      <div :class="$style.appearance">
        <div :class="$style.div5">外观设置</div>
      </div>
    </div>
    <Privacy prop="通知设置" prop1="/-1.svg" prop2="关于我们" />
    <div :class="$style.appearance">
      <div :class="$style.div5">版本介绍</div>
    </div>
    <div :class="$style.support">
      <div :class="$style.supportOptions">
        <div :class="$style.div5">更新记录</div>
        <img :class="$style.icon1" alt="" src="/-1.svg" />
        <div :class="$style.div5">帮助中心</div>
        <img :class="$style.icon1" alt="" src="/-1.svg" />
        <div :class="$style.div5">客服中心</div>
        <img :class="$style.icon1" alt="" src="/-1.svg" />
        <div :class="$style.div10">退出登录</div>
      </div>
    </div>
  </div>
</template>
<script>
  import { defineComponent } from "vue";
  import Privacy from "./Privacy.vue";

  export default defineComponent({
    name: "Account",
    components: { Privacy },
  });
</script>
<style module>
  .icon {
    width: 204px;
    height: 1286px;
    position: relative;
    display: none;
    z-index: 0;
  }
  .hoverIcon {
    width: 22px;
    height: 22px;
    position: absolute;
    margin: 0 !important;
    top: 176px;
    right: 30px;
    object-fit: cover;
    z-index: 2;
  }
  .div {
    position: relative;
    display: inline-block;
    min-width: 49px;
    z-index: 1;
  }
  .accountSetting {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0px var(--padding-6xs) 0px var(--padding-5xs);
    font-size: var(--font-size-xs);
    color: var(--color-gray-100);
  }
  .div1 {
    height: 36px;
    width: 184px;
    position: relative;
    border-radius: var(--br-9xs);
    background-color: var(--color-darkslategray-100);
    display: none;
  }
  .div2 {
    position: relative;
    display: inline-block;
    min-width: 57px;
    z-index: 2;
  }
  .settingOptions {
    align-self: stretch;
    border-radius: var(--br-9xs);
    background-color: var(--color-darkslategray-100);
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-5xs) var(--padding-5xs) var(--padding-3xs);
    z-index: 1;
    color: var(--color-white);
  }
  .div3 {
    height: 36px;
    width: 184px;
    position: relative;
    border-radius: var(--br-9xs);
    background-color: var(--color-darkslategray-200);
    display: none;
  }
  .settingOptions1 {
    align-self: stretch;
    border-radius: var(--br-9xs);
    background-color: var(--color-darkslategray-200);
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-5xs) var(--padding-5xs) var(--padding-3xs);
    z-index: 1;
  }
  .div5 {
    position: relative;
    display: inline-block;
    min-width: 57px;
    z-index: 1;
  }
  .appearance {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0px var(--padding-6xs) 0px var(--padding-5xs);
  }
  .settings {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-4xs);
  }
  .icon1 {
    align-self: stretch;
    height: 1px;
    position: relative;
    border-radius: var(--br-9xs);
    max-width: 100%;
    overflow: hidden;
    flex-shrink: 0;
    z-index: 1;
  }
  .div10 {
    position: relative;
    color: var(--color-tomato);
    display: inline-block;
    min-width: 57px;
    z-index: 1;
  }
  .supportOptions {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-smi);
  }
  .support {
    align-self: stretch;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0px var(--padding-5xs);
  }
  .account {
    align-self: stretch;
    background-color: var(--color-darkslategray-300);
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-3xs) var(--padding-3xs) var(--padding-771xl);
    position: relative;
    gap: var(--gap-lg);
    text-align: left;
    font-size: var(--font-size-sm);
    color: var(--color-darkgray);
    font-family: var(--font-abel);
  }

  @media screen and (max-width: 1200px) {
    .account {
      padding-top: var(--padding-xl);
      padding-bottom: var(--padding-494xl);
      box-sizing: border-box;
    }
  }
  @media screen and (max-width: 750px) {
    .account {
      padding-bottom: var(--padding-314xl);
      box-sizing: border-box;
    }
  }
</style>
