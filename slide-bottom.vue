<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $page, $nav, $frontmatter } = useSlideContext()

const isCover = computed(() => $frontmatter.layout === 'cover')

// Titolo del capitolo corrente: l'ultima slide «cover» prima di questa.
const chapter = computed(() => {
  const slides = $nav.value?.slides ?? []
  for (let i = Math.min($page.value, slides.length) - 1; i > 0; i--) {
    const slide = slides[i]?.meta?.slide
    if (slide?.frontmatter?.layout === 'cover' && slide?.frontmatter?.routeAlias)
      return slide.title
  }
  return 'Coding e Prompt Engineering'
})

const progress = computed(() => ($page.value / ($nav.value?.total || 1)) * 100)
</script>

<template>
  <template v-if="!isCover">
    <div class="deck-footer">
      <span>{{ chapter }}</span>
      <span>{{ $page }} / {{ $nav.total }}</span>
    </div>
    <div class="deck-progress" :style="{ width: `${progress}%` }" />
  </template>
</template>
