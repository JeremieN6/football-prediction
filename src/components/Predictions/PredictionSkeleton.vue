<template>
  <div class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
    <div class="flex animate-pulse flex-col gap-6">
      <div class="space-y-3">
        <div class="h-3 w-32 rounded-full bg-gray-200 dark:bg-gray-600"></div>
        <div class="h-5 w-3/4 rounded-full bg-gray-200 dark:bg-gray-600"></div>
        <div class="h-3 w-1/2 rounded-full bg-gray-200 dark:bg-gray-600"></div>
      </div>

      <div class="h-24 rounded-lg bg-gray-200 dark:bg-gray-600"></div>

      <div class="grid gap-3 md:grid-cols-3">
        <div v-for="index in 3" :key="index" class="h-20 rounded-lg bg-gray-200 dark:bg-gray-600"></div>
      </div>
    </div>
  </div>
</template>
