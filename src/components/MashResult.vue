<script setup lang="ts">
// This component simply displays the final winning options to the player in a formatted way - Result display and narrative
import type { ResultData } from '@/types';

const props = defineProps<{
  finalResult: ResultData;
}>();

// Defines the event emitted when the player wants to start a new game. It carries no data
const emit = defineEmits<{
  (e: 'reset'): void;
}>();

</script>


<template>
  <div class="a4-notebook-page">
    <div class="header-content">
      <h2>Your MASH Destiny is Written!</h2>
      <p class="story-text">
        You are destined to live in a <span class="highlight-red">{{props.finalResult.MASH}}</span> in the great place of <span class="highlight-red">{{props.finalResult.Place}}</span>.  
        You will marry your true love, <span class="highlight-red">{{props.finalResult.Partner}}</span>, and drive a <span class="highlight-red">{{props.finalResult.Car}}</span>. 
        You'll have <span class="highlight-red">{{props.finalResult.Kids}}</span> children and your high-paying job as a <span class="highlight-red">{{props.finalResult.Job}}</span> will net you a massive <span class="highlight-red">{{props.finalResult.Salary}}</span> in annual income!
      </p>
    </div>

    <div v-for="(value, key) in finalResult" :key="key" class="category-block">
    <span class="result">{{ key }} - {{ value }}</span>
    </div>

    <div class="controls-container">
      <button @click="$emit('reset')" class="reset-button">
        Play Again
      </button>
    </div>
  </div>
</template>


<style scoped>

.story-text {
  font-size: 1.6em;
  line-height: 1.95em;
  text-align: center;
  margin-top: 35px;
  margin-bottom: 40px;
}

.highlight-red {
  color: #e74c3c;
  font-weight: bold;
}

.result {
  font-size: 1.1em;
  color: #333;
  display: block;
  margin-bottom: 10px;
  padding-top: 5px;
  line-height: 0.6em;
}

.controls-container {
  text-align: center;
  padding-top: 40px;
}

.reset-button {
  display: block;
  width: 100%;
  padding: 15px;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 1.2em;
  cursor: pointer;
  transition: background-color 0.3s;
}

</style>

