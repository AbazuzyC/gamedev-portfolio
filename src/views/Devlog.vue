<template>
  <div>
    <h1>Devlog</h1>

    <div class="devlog-intro">
      Notes, design breakdowns, playtest lessons, and behind-the-scenes updates from the games I'm working on.
    </div>

    <div v-if="allTags.length > 0" class="tag-filters">
      <button
        type="button"
        class="filter-pill"
        :class="{ active: selectedTag === 'All' }"
        @click="selectedTag = 'All'"
      >
        All
      </button>
      <button
        v-for="tag in allTags"
        :key="tag"
        type="button"
        class="filter-pill"
        :class="{ active: selectedTag === tag }"
        @click="selectedTag = tag"
      >
        {{ tag }}
      </button>
    </div>

    <div class="devlog-timeline">
      <article
        v-for="entry in filteredEntries"
        :key="entry.id"
        class="devlog-item"
        @click="openEntry(entry)"
      >
        <div class="timeline-marker">
          <span class="timeline-dot"></span>
        </div>

        <div class="devlog-card" :class="{ 'has-cover': !!entry.coverUrl }">
          <div class="devlog-body">
            <div class="devlog-meta">
              <span class="devlog-date">{{ entry.date }}</span>
              <span v-if="entry.game" class="devlog-game">{{ entry.game }}</span>
            </div>

            <h2 class="devlog-title">{{ entry.title }}</h2>
            <p class="devlog-summary">{{ entry.summary }}</p>

            <div class="devlog-footer">
              <div class="devlog-tags">
                <span v-for="tag in entry.tags" :key="tag" class="devlog-tag">
                  {{ tag }}
                </span>
              </div>
              <span class="read-more">Read more &rarr;</span>
            </div>
          </div>

          <div
            v-if="entry.coverUrl"
            class="devlog-cover"
            :style="{ 'background-image': 'url(' + entry.coverUrl + ')' }"
          ></div>
        </div>
      </article>
    </div>

    <ProjectDetailsOverlay
      v-on:close="showPopup = false"
      :visible="showPopup"
      :title="popupTitle"
      :htmlContent="popupContent"
      :color="popupColor"
    />
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import ProjectDetailsOverlay from "@/components/ProjectDetailsOverlay.vue";
import devlogEntries, { DevlogEntry } from "@/data/DevlogData";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export default Vue.extend({
  name: "Devlog",
  components: {
    ProjectDetailsOverlay,
  },
  data: function () {
    return {
      entries: devlogEntries as DevlogEntry[],
      selectedTag: "All",
      showPopup: false,
      popupTitle: "",
      popupColor: "#383838",
      popupContent: "",
    };
  },
  computed: {
    allTags: function (): string[] {
      const seen: { [key: string]: boolean } = {};
      const result: string[] = [];
      for (let i = 0; i < this.entries.length; i++) {
        const tags = this.entries[i].tags;
        for (let j = 0; j < tags.length; j++) {
          const tag = tags[j];
          if (!seen[tag]) {
            seen[tag] = true;
            result.push(tag);
          }
        }
      }
      return result;
    },
    filteredEntries: function (): DevlogEntry[] {
      if (this.selectedTag === "All") {
        return this.entries;
      }
      return this.entries.filter((entry) => {
        return entry.tags.indexOf(this.selectedTag) !== -1;
      });
    },
  },
  methods: {
    openEntry: function (entry: DevlogEntry) {
      const metaParts: string[] = [escapeHtml(entry.date)];
      if (entry.game) {
        metaParts.push(escapeHtml(entry.game));
      }
      if (entry.tags.length > 0) {
        metaParts.push(entry.tags.map(escapeHtml).join(" · "));
      }

      const metaHeader =
        '<div style="font-size: 0.9em; color: #888; border-bottom: 1px solid #e4e4e4; padding-bottom: 12px; margin-bottom: 24px;">' +
        metaParts.join(" &nbsp;|&nbsp; ") +
        "</div>";

      this.popupTitle = entry.title;
      this.popupColor = entry.accentColor || "#383838";
      this.popupContent = metaHeader + entry.htmlContent;
      this.showPopup = true;
      window.scrollTo(0, 0);
    },
  },
});
</script>

<style scoped lang="less">
@import "../css/variables.less";

.devlog-intro {
  margin-bottom: 28px;
  max-width: 780px;
}

.tag-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 32px;
}

.filter-pill {
  background-color: rgba(0, 0, 0, 0.22);
  color: @textColor;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 999px;
  padding: 5px 14px;
  font-family: inherit;
  font-size: 0.85em;
  cursor: pointer;
  opacity: 0.72;
  transition: opacity 0.15s ease, background-color 0.15s ease, border-color 0.15s ease;
}

.filter-pill:hover {
  opacity: 1;
  border-color: rgba(255, 255, 255, 0.35);
}

.filter-pill.active {
  opacity: 1;
  background-color: rgba(255, 255, 255, 0.14);
  border-color: rgba(255, 255, 255, 0.48);
  font-weight: 700;
}

.devlog-timeline {
  max-width: 900px;
  position: relative;
  border-left: 2px solid rgba(255, 255, 255, 0.12);
  padding-left: 24px;
  margin-left: 6px;
}

.devlog-item {
  position: relative;
  margin-bottom: 24px;
  cursor: pointer;
}

.devlog-item:last-child {
  margin-bottom: 0;
}

.timeline-marker {
  position: absolute;
  left: -31px;
  top: 24px;
}

.timeline-dot {
  display: block;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: @textColor;
  border: 2px solid @contentBgColor;
  opacity: 0.65;
  transition: transform 0.15s ease, opacity 0.15s ease;
}

.devlog-item:hover .timeline-dot {
  opacity: 1;
  transform: scale(1.18);
}

.devlog-card {
  display: flex;
  flex-direction: column;
  background-color: rgba(0, 0, 0, 0.22);
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 20px 24px;
  transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}

.devlog-item:hover .devlog-card {
  background-color: rgba(0, 0, 0, 0.34);
  border-color: rgba(255, 255, 255, 0.25);
  transform: translateY(-2px);
}

.devlog-body {
  flex: 1;
  min-width: 0;
}

.devlog-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
  font-size: 0.82em;
}

.devlog-date {
  opacity: 0.68;
}

.devlog-game {
  background-color: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.16);
  padding: 1px 9px;
  border-radius: 4px;
  font-size: 0.92em;
}

.devlog-title {
  margin: 0 0 10px 0;
  font-size: 1.38em;
  line-height: 1.3em;
  font-weight: 700;
  color: @textColor;
}

.devlog-summary {
  margin: 0 0 16px 0;
  font-size: 0.96em;
  line-height: 1.6em;
  opacity: 0.82;
  text-align: left;
}

.devlog-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.devlog-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.devlog-tag {
  font-size: 0.78em;
  padding: 2px 9px;
  border-radius: 4px;
  background-color: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.1);
  opacity: 0.82;
}

.read-more {
  font-size: 0.88em;
  opacity: 0.7;
  white-space: nowrap;
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.devlog-item:hover .read-more {
  opacity: 1;
  transform: translateX(3px);
}

.devlog-cover {
  width: 100%;
  height: 160px;
  margin-top: 16px;
  background-size: cover;
  background-position: center;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

@media only screen and (min-width: 620px) {
  .devlog-card.has-cover {
    flex-direction: row;
    align-items: stretch;
    gap: 24px;
  }

  .devlog-cover {
    width: 210px;
    height: auto;
    min-height: 130px;
    margin-top: 0;
    flex-shrink: 0;
  }
}
</style>
