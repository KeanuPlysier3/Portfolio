<script setup>
import EasedCluster from './EasedCluster.vue'
import Arrow from './Arrow.vue'
import { isPhone } from '../breakpoints.js'
import { SOCIAL_LIST, EMAIL, PHONE } from '../data/lists.js'

//GROUP: GLOBALS
const YEAR = 2026
</script>

<template>
  <section id="contact" class="contact" aria-labelledby="contact-title">
    <EasedCluster
      :cluster-reach="isPhone ? 1.1 : 0.7"
      :line-width="isPhone ? 0.05 : 0.5"
      :origin-x="0.5"
      :origin-y="isPhone ? 0.62 : 2.2"
    />

    <div class="contact__body">
      <div class="contact__links">
        <ul class="contact__list">
          <li v-for="link in SOCIAL_LIST" :key="link.label" class="contact__item">
            <a class="contact__link" :href="link.href" target="_blank" rel="noopener"
              >{{ link.label }}<Arrow v-if="isPhone" class="contact__arrow"
            /></a>
          </li>
        </ul>

        <ul class="contact__list">
          <li class="contact__item">
            <a class="contact__link contact__link--plain" :href="'mailto:' + EMAIL">{{ EMAIL }}</a>
          </li>
          <li class="contact__item">
            <a class="contact__link contact__link--plain" :href="'tel:+32' + PHONE.slice(1)">{{
              PHONE
            }}</a>
          </li>
        </ul>
      </div>

      <h2 id="contact-title" class="contact__title">Contact</h2>
    </div>

    <div class="contact__credits">
      <p class="contact__credit">Keanu Plysier {{ YEAR }}</p>
      <p class="contact__credit">Student @ Devine</p>
    </div>
  </section>
</template>

<style scoped>
.contact {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: clamp(6rem, 15.3dvh, 10rem) 1.98dvw clamp(1rem, 3dvh, 2rem);
  background: var(--color-footer);
  color: var(--color-on-footer);
}

/* SHRINKS TO TITLE WIDTH */
.contact__body {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  width: fit-content;
  max-width: 100%;
}

.contact__links {
  display: flex;
  flex-wrap: wrap;
  column-gap: clamp(3rem, 8dvw, 6rem);
  row-gap: 1rem;
}

.contact__list {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.contact__item {
  margin: 0;
}

.contact__link {
  color: inherit;
  font-size: clamp(1rem, 1.3dvw, 1.25rem);
  font-weight: calc(300 + var(--weight-shift));
  letter-spacing: 0.02em;
  text-decoration: underline;
  text-decoration-thickness: var(--line-width);
  text-underline-offset: 0.2em;
  text-transform: uppercase;
}

/* EMAIL AND PHONE */
.contact__link--plain {
  text-transform: none;
}

/* RULE ABOVE TITLE */
.contact__title {
  margin: 0;
  padding-top: 0.04em;
  border-top: 0.125rem solid currentColor;
  font-size: clamp(4rem, 17.5dvw, 20rem);
  font-weight: calc(100 + var(--weight-shift));
  line-height: 1;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  white-space: nowrap;
}

/* BOTTOM BAR */
.contact__credits {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem 2rem;
  margin-top: clamp(1.5rem, 4dvh, 3rem);
}

.contact__credit {
  margin: 0;
  font-size: 0.75rem;
  font-weight: calc(300 + var(--weight-shift));
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

/* PHONE: 48 ROWS, FULL WIDTH TITLE */
@media (width < 48rem) {
  .contact {
    padding: calc(var(--phone-space) * 1.5) 1rem var(--phone-space);
  }

  .contact__body {
    width: 100%;
    gap: 0;
  }

  .contact__links {
    flex-direction: column;
    row-gap: 1.5rem;
  }

  .contact__list {
    gap: 0.625rem;
  }

  .contact__list:first-child {
    gap: 0;
  }

  .contact__list:first-child .contact__item {
    border-bottom: var(--line-width) solid color-mix(in srgb, currentColor 30%, transparent);
  }

  .contact__list:first-child .contact__link {
    display: flex;
    justify-content: space-between;
    align-items: center;
    min-height: 3rem;
    text-decoration: none;
  }

  .contact__link {
    font-size: 1rem;
    letter-spacing: 0.04em;
  }

  .contact__arrow {
    width: 0.8125rem;
    height: 0.8125rem;
  }

  .contact__title {
    margin-top: clamp(6rem, 30dvh, 15rem);
    font-size: clamp(3rem, 18.3dvw, 4.5rem);
    letter-spacing: -0.01em;
  }

  .contact__credits {
    margin-top: 1rem;
  }

  .contact__credit {
    font-size: 0.6875rem;
  }
}
</style>
