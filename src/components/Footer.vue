<template>
  <div class="footer">
    <div class="footer-inner">
      <!-- <div class="left"><a href="https://github.com/schouffy/gamedev-portfolio" target="blank">Portfolio</a> by schouffy</div> -->
      <div class="right">Reach me at <a href="mailto:abufadelabas20@gmail.com">abufadelabas20@gmail.com</a> or <router-link to="/contact">through here</router-link></div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from "vue";

export default Vue.extend({
  name: "Footer"
});
</script>

<style scoped lang="less">

@import '../css/variables.less';

.footer {
  background-color: @bodyBgColor;
  width: 100%;
  font-size: 0.8em;
  opacity: 0.7;
}

.footer-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px 20px;
  box-sizing: border-box;
}

.left, .right {
  text-align: center;
}

@media only screen and (min-width: 620px){
  .footer-inner {
    justify-content: flex-end;
    padding: 20px;
  }

  .right {
    text-align: right;
  }
}
</style>