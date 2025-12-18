<script setup lang="ts">
// This component manages the state of all the destiny options, implements the counting and elimination algorithm, and handles the visual suspense by delaying the process - Elimination logic and visualization
import { ref, computed, watch } from 'vue';
import type { ResultData, EliminationItem } from '@/types';

const props = defineProps<{
  initialData: ResultData;
  mashNumber: number;
}>();

const emit = defineEmits<{
  (e: 'game-over', data: ResultData): void;
}>();

const ELIMINATION_SPEED = 300; // Time in ms for visual suspense
const NUM_OF_CATEGORIES = 7; // MASH + 6 user categories
const isRunning = ref(false);
const currentStep = ref(0);
const allItems = ref<EliminationItem[]>([]);
const lastEliminatedIndex = ref(-1); // Tracks the last eliminated item's index in activeItems

// --- Initialization ---
const initializeItems = () => {
  allItems.value = [];
  // Transform the initialData (strings separated by '|') into a flat list of items
  for (const key in props.initialData) {
    const categoryKey = key as keyof ResultData;
    const values = props.initialData[categoryKey].split('|');

    values.forEach(value => {
      allItems.value.push({ key: categoryKey, value, eliminated: false });
    });
  }
};

// --- Computed State ---
const activeItems = computed(() => allItems.value.filter(item => !item.eliminated));
const itemsLeft = computed(() => activeItems.value.length);

// Returns a count of how many non-eliminated items exist for a specific category key.
const countActiveInCategory = (key: keyof ResultData) => {
  return allItems.value.filter(item => item.key === key && !item.eliminated).length;
};

const isGameOver = computed(() => itemsLeft.value === NUM_OF_CATEGORIES); // 1 of each category

// --- Watcher to Start Game ---
watch(() => props.initialData, initializeItems, { immediate: true });

// --- Core Elimination Logic ---
const eliminateNext = async () => {
  if (isGameOver.value || isRunning.value) return;

  isRunning.value = true;
  let activeIndex = lastEliminatedIndex.value; // Start at the resting position
  
  // Start the visual counting animation
  for (let i = 0; i < props.mashNumber; i++) {
    // Find the actual index in the filtered activeItems array
    activeIndex = (activeIndex + 1) % itemsLeft.value;
    // --- SKIP LOCKED WINNERS ---
    let item = activeItems.value[activeIndex];

    // While the current item is the last one in its category (a winner), skip it
    while (countActiveInCategory(item.key) === 1) {
      // Advance to the next item
      activeIndex = (activeIndex + 1) % itemsLeft.value;
      item = activeItems.value[activeIndex];
    }

    currentStep.value = activeIndex + 1;
    
    // Short pause for visualization
    await new Promise(resolve => setTimeout(resolve, ELIMINATION_SPEED));
  }

  // Find the actual item to eliminate
  const itemToEliminate = activeItems.value[activeIndex];
  if (itemToEliminate) {
    itemToEliminate.eliminated = true;
    
    // Update the starting point for the next count
    lastEliminatedIndex.value = activeIndex - 1;
    if (lastEliminatedIndex.value < - 1) {
      lastEliminatedIndex.value = itemsLeft.value - 2; // Start from beginning
    }
  }

  currentStep.value = 0; // Reset step visual
  isRunning.value = false;

  // Check for game completion
  if (isGameOver.value) {
    processFinalResults();
  }
};

const processFinalResults = () => {
  const finalResults: ResultData = {} as ResultData;
  const winnerItems = allItems.value.filter(item => !item.eliminated);
  
  // Find the single winner for each category
  winnerItems.forEach(item => {
    finalResults[item.key] = item.value;
  });

  emit('game-over', finalResults);
};

</script>


<template>
  <div class="a4-notebook-page">
    <div class="header-content">
        <h2> Elimination Round</h2>

        <div v-if="!isGameOver">
            <div class="mash-number-display">
                <p>
                    MASH Number: <span class="highlight-number">{{ props.mashNumber }}</span>
                    &nbsp;&nbsp;&nbsp;&nbsp;
                    Items Remaining: <span class="highlight-number">{{ itemsLeft }}</span>
                </p>
            </div>
        </div>
    </div>
    <!--  items-grid  -->
    <div class="category-grid">  
      <div 
        v-for="(item, index) in allItems"
        :key="item.key + item.value"
        :class="{
          'grid-item': true,
          'eliminated': item.eliminated,
          'counting': !item.eliminated && currentStep === activeItems.indexOf(item) + 1
        }"
      >
        <span class="category-key">{{ item.key }}</span>
        <span class="item-value">{{ item.value }}</span>

        <span v-if="item.eliminated" class="elimination-line"></span>
      </div>
    </div>
    <div class="controls-container">
        <button @click="eliminateNext" :disabled="isRunning || isGameOver" class="next-button">
            {{ isRunning ? 'Counting...' : 'Eliminate Next Fate' }}
        </button>
    </div>
  </div>
</template>


<style scoped>

.mash-number-display {
  font-family: 'Permanent Marker', cursive;
  font-size: 1.0em;
  color: #555;
  padding-top: 3px;
}

.highlight-number {
  font-weight: bold;
  color: #e74c3c;
  font-size: 1.2em;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 11px; 
  width: 100%;
  padding-top: 2px;
}

.grid-item {
  position: relative;
  color: #333;
  height: 40px; 
  padding: 10px;
  border: 1px dashed #ddd;
  font-size: 0.9em;
  line-height: 1.2;
  text-align: center;
  overflow: hidden;
  margin-bottom: 2px;
}

.eliminated {
  opacity: 0.6;
  color: #666;
}

.counting {
  background-color: #fcf8e3;
  box-shadow: 0 0 5px rgba(243, 156, 18, 0.5);
  transform: scale(1.03);
  transition: all 0.1s;
}

.category-key {
  font-size: 1.1em;  
  color: #333;
  display: block;
  margin-bottom: 5px;
}

.item-value {
  display: block;
  color: #2c3e50;
  font-weight: 500;
  font-weight: bold;
  font-size: 1.1em;
}

.elimination-line {
  position: absolute;
  top: 50%; 
  left: 5%;
  width: 90%;
  height: 3px;
  background-color: #ff0000;
  transform: translateY(-50%) rotate(-7deg); 
  box-shadow: 0 1px 1px rgba(0, 0, 0, 0.1);
}

.controls-container {
  text-align: center;
  padding-top: 12px;
}

.next-button {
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

.next-button:disabled {
  background-color: #7f8c8d;
  cursor: not-allowed;
}

</style>
