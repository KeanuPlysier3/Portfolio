<script setup>
import { TabsRoot, TabsList, TabsTrigger, TabsContent } from 'reka-ui'
import Arrow from './Arrow.vue'

//GROUP: PROPS
const props = defineProps({
  // LIST OF { title, text, team? }
  options: { type: Array, required: true },
})
</script>

<template>
  <!-- MANUAL SO SWIPING THE LIST NEVER SWITCHES TABS -->
  <TabsRoot class="text-tabs" :default-value="props.options[0]?.title" activation-mode="manual">
    <TabsList class="text-tabs__list">
      <TabsTrigger
        v-for="option in props.options"
        :key="option.title"
        class="text-tabs__trigger"
        :value="option.title"
      >
        {{ option.title }}
      </TabsTrigger>
    </TabsList>

    <!-- ALL PANELS STACKED, HEIGHT OF THE LONGEST -->
    <div class="text-tabs__panels">
      <TabsContent
        v-for="option in props.options"
        :key="option.title"
        class="text-tabs__content"
        :value="option.title"
        force-mount
      >
        <!-- TEAM AS ROWS -->
        <ul v-if="option.team" class="text-tabs__team">
          <li v-for="member in option.team" :key="member.name" class="text-tabs__member">
            <a
              v-if="member.link"
              class="text-tabs__member-name"
              :href="member.link"
              target="_blank"
              rel="noopener"
              >{{ member.name }} <Arrow
            /></a>
            <span v-else class="text-tabs__member-name">{{ member.name }}</span>
            <span class="text-tabs__member-role">{{ member.role }}</span>
          </li>
        </ul>
        <!-- TRUSTED STATIC HTML ONLY -->
        <p v-else class="text-tabs__text" v-html="option.text"></p>
      </TabsContent>
    </div>
  </TabsRoot>
</template>

<style scoped>
/* SCROLLS SIDEWAYS IF THE TABS DO NOT FIT */
.text-tabs__list {
  display: flex;
  justify-content: space-between;
  gap: 1.25rem;
  overflow-x: auto;
  border-bottom: var(--line-width) solid var(--color-divider);
  scrollbar-width: none;
}

.text-tabs__list::-webkit-scrollbar {
  display: none;
}

/* 44 TAP HEIGHT */
.text-tabs__trigger {
  flex-shrink: 0;
  min-height: 2.75rem;
  margin-bottom: calc(var(--line-width) * -1);
  padding: 0.875rem 0 0.625rem;
  border: 0;
  border-bottom: 0.125rem solid transparent;
  background: none;
  color: var(--color-ink);
  font-size: 0.75rem;
  font-weight: calc(200 + var(--weight-shift));
  line-height: normal;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  cursor: pointer;
}

/* ACTIVE TAB UNDERLINED */
.text-tabs__trigger[data-state='active'] {
  border-bottom-color: var(--color-ink);
  font-weight: calc(500 + var(--weight-shift));
}

.text-tabs__trigger:focus-visible {
  outline: var(--line-width) solid var(--color-ink);
  outline-offset: 0.25rem;
}

.text-tabs__panels {
  display: grid;
  padding-top: 1.5rem;
}

.text-tabs__content {
  grid-area: 1 / 1;
  outline: none;
}

/* INACTIVE KEEPS ITS SPACE, STAYS INVISIBLE */
.text-tabs__content[data-state='inactive'] {
  visibility: hidden;
}

.text-tabs__content[data-state='active'] {
  animation: tab-in 0.35s ease;
}

@keyframes tab-in {
  from {
    opacity: 0;
    translate: 0 0.5rem;
  }
}

.text-tabs__text {
  margin: 0;
  font-size: 0.9375rem;
  font-weight: calc(300 + var(--weight-shift));
  line-height: var(--phone-leading);
  letter-spacing: var(--phone-tracking);
}

/* GAP BETWEEN SENTENCES */
.text-tabs__text :deep(br) {
  content: '';
  display: block;
  margin-bottom: 0.75rem;
}

/* REDUCED MOTION */
@media (prefers-reduced-motion: reduce) {
  .text-tabs__content[data-state='active'] {
    animation: none;
  }
}

/* TEAM ROWS */
.text-tabs__team {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.text-tabs__member {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  min-height: 2.75rem;
  padding-block: 0.5rem;
  border-bottom: var(--line-width) solid var(--color-divider);
}

.text-tabs__member-name {
  display: inline-flex;
  align-items: flex-start;
  gap: 0.375rem;
  color: var(--color-ink);
  font-size: 0.875rem;
  font-weight: calc(700 + var(--weight-shift));
  text-decoration: underline;
  text-underline-offset: 0.15em;
}

.text-tabs__member-role {
  color: var(--color-ink);
  font-size: 0.8125rem;
  font-weight: calc(300 + var(--weight-shift));
  text-align: right;
  opacity: 0.6;
}
</style>
