<template>
  <transition name="fade">
    <div v-if="visible">
      <div class="overlay" @click="$emit('close')">
      </div>
      <div class="dialog" ref="dialog" :style="{ 'background-color': color }">
        <h1 class="dialog-title">{{ title }}</h1>
        <div @click="$emit('close')" class="dialog-close"><i class="fa fa-times fa-lg fa-fw"></i></div>
        <div class="dialog-content">
          <div v-html="htmlContent"></div>
          <div class="dialog-bottom">
          <a @click="$emit('close')" class="dialog-close-button">Close</a>
        </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script lang="ts">
import Vue from "vue";

interface ResizeObserverInstance {
  observe(target: Element): void;
  disconnect(): void;
}

interface ResizeObserverCtor {
  new (callback: () => void): ResizeObserverInstance;
}

export default Vue.extend({
  name: "ProjectDetailsOverlay",
  props: {
    visible: Boolean,
    color: String,
    title: String,
    htmlContent: String,
  },
  data: function () {
    return {
      resizeObserver: null as ResizeObserverInstance | null,
      trackedMain: null as HTMLElement | null,
    };
  },
  watch: {
    visible: function (isVisible: boolean) {
      if (isVisible) {
        this.$nextTick(() => {
          this.attachHeightSync();
        });
      } else {
        this.clearHeightSync();
      }
    },
    htmlContent: function () {
      if (this.visible) {
        this.$nextTick(() => {
          this.syncMainHeight();
        });
      }
    },
  },
  mounted() {
    window.addEventListener("keydown", this.onKeyDown);
    if (this.visible) {
      this.$nextTick(() => {
        this.attachHeightSync();
      });
    }
  },
  beforeDestroy() {
    window.removeEventListener("keydown", this.onKeyDown);
    this.clearHeightSync();
  },
  methods: {
    getImage: function(url: string) {
      console.log("fetching image " + url);
    },
    onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && this.visible) {
        this.$emit("close");
      }
    },
    attachHeightSync() {
      this.clearHeightSync();
      const rootEl = this.$el as HTMLElement | null;
      const mainEl =
        rootEl && typeof rootEl.closest === "function"
          ? (rootEl.closest(".main") as HTMLElement | null)
          : null;
      this.trackedMain = mainEl;
      this.syncMainHeight();

      const dialogEl = this.$refs.dialog as HTMLElement | undefined;
      const ObserverCtor = (window as unknown as {
        ResizeObserver?: ResizeObserverCtor;
      }).ResizeObserver;
      if (dialogEl && ObserverCtor) {
        this.resizeObserver = new ObserverCtor(() => {
          this.syncMainHeight();
        });
        this.resizeObserver.observe(dialogEl);
      }
      window.addEventListener("resize", this.syncMainHeight);
    },
    syncMainHeight() {
      if (!this.visible || !this.trackedMain) {
        return;
      }
      const dialogEl = this.$refs.dialog as HTMLElement | undefined;
      if (!dialogEl) {
        return;
      }
      const mainRect = this.trackedMain.getBoundingClientRect();
      const dialogRect = dialogEl.getBoundingClientRect();
      const requiredHeight = Math.ceil(dialogRect.bottom - mainRect.top + 48);
      this.trackedMain.style.minHeight = requiredHeight + "px";
    },
    clearHeightSync() {
      if (this.resizeObserver) {
        this.resizeObserver.disconnect();
        this.resizeObserver = null;
      }
      window.removeEventListener("resize", this.syncMainHeight);
      if (this.trackedMain) {
        this.trackedMain.style.minHeight = "";
        this.trackedMain = null;
      }
    },
  }
});
</script>

<style scoped>
.overlay {
  background-color: rgba(0,0,0,0.5);
  z-index: 100;
  position:fixed;
  top:0px;
  left:0px;
  right:0px;
  bottom: 0px;
}

.dialog {
  position:absolute;
  top: 0px;
  left: 0px;
  right: 0px;
  z-index: 101;
  margin: 20px;
  padding-bottom: 10px;
  color:white;
}

iframe {
  width: 100%;
}

h1.dialog-title {
    text-align: center;
    font-size: 1.3em;
    margin: 0px;
    padding: 22px;
}

.dialog-content {
  padding: 20px;
}

.dialog-content {
  background-color: #fcfcfc;
  color: #696969;
}
.dialog-close {
  position: absolute;
  top: 20px;
  right: 20px;
  cursor:pointer;
  font-size: 1.2em;
  font-weight: 100;
}
.dialog-close:hover {
  opacity: 0.6;
}

.dialog-bottom {
  text-align: center;
}

a.dialog-close-button {
  cursor:pointer;
  font-size: 1.4em;
  display: inline-block;
  margin: 0 auto;
}

@media only screen and (min-width: 620px){
  .dialog {
    margin: 0 auto;
    margin-top: 80px;
    margin-bottom: 40px;
    max-width: 1000px;
  }

  h1.dialog-title {
    font-size: 1.6em;
  }

  .dialog-content {
    padding: 40px;
  }
}

</style>
