<script setup>
import { ref } from 'vue'

const isCopying = ref(false)

const copyEmail = async () => {
  if (isCopying.value) return
  try {
    await navigator.clipboard.writeText('usagid@varesa.moe')
    isCopying.value = true
    setTimeout(() => {
      isCopying.value = false
    }, 300)
  } catch (err) {
    console.error('Failed to copy', err)
  }
}
</script>

<template>
  <div class="h-screen bg-white flex justify-center overflow-hidden">
    <div class="w-full max-w-5xl border-x-2 border-primary flex flex-col h-full">
      <header class="flex-shrink-0 flex items-end border-b-2 border-primary h-20 px-10">
        <div class="flex items-end h-full pr-8">
          <div class="h-28 w-32 bg-[url('/usagid.svg')] bg-no-repeat bg-contain bg-bottom" style="filter: invert(47%) sepia(87%) saturate(2250%) hue-rotate(349deg) brightness(98%) contrast(98%);"></div>
        </div>
        <nav class="flex h-full items-stretch ml-4">
          <NuxtLink to="/" class="nav-link">
            <span class="nav-text">home</span>
          </NuxtLink>

          <NuxtLink to="/projects" class="nav-link">
            <span class="nav-text">projects</span>
          </NuxtLink>

          <NuxtLink to="/about" class="nav-link">
            <span class="nav-text">about</span>
          </NuxtLink>
          
          <NuxtLink to="/pricing" class="nav-link">
            <span class="nav-text">pricing</span>
          </NuxtLink>
          
          <NuxtLink to="/support" class="nav-link">
            <span class="nav-text">support</span>
          </NuxtLink>
        </nav>
      </header>

      <main class="flex-1 flex flex-col relative overflow-y-auto">
        <slot />
      </main>

      <footer class="flex-shrink-0 flex justify-between items-stretch border-t-2 border-primary h-8">
        <div class="flex items-center px-10">
          <a href="https://github.com/usagid" target="_blank" class="text-primary flex items-center">
            <Icon name="mdi:github" class="w-5 h-5" />
          </a>
        </div>
        <div 
          @click="copyEmail"
          :class="['bg-primary text-white font-bold text-sm flex items-center pr-6 cursor-pointer select-none', isCopying ? 'animate-elastic-pad' : 'pl-8']"
        >
          usagid@varesa.moe
        </div>
      </footer>
    </div>
  </div>
</template>

<style scoped>
.nav-link {
  @apply relative flex items-center justify-center px-10 transform -skew-x-[25deg] origin-bottom bg-transparent text-primary;
}

.nav-link.router-link-active {
  @apply bg-primary text-white;
}

.nav-text {
  @apply transform skew-x-[25deg] font-bold text-xl;
}

@keyframes elastic-pad-left {
  0% { padding-left: 2rem; }
  40% { padding-left: 3.5rem; }
  70% { padding-left: 1.7rem; }
  100% { padding-left: 2rem; }
}

.animate-elastic-pad {
  animation: elastic-pad-left 0.3s ease-out;
}
</style>
