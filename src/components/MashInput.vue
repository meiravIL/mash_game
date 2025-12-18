<script setup lang="ts">
// This component collects the player's choices and validates the input forms
import { ref, reactive, computed } from 'vue';
import type { CategoryInput, ResultData } from '@/types';

// Defines the single event this component emits: 'start-game'.
const emit = defineEmits<{
  (e: 'start-game', data: ResultData, mashNumber: number): void;
}>();

// --- Input Definitions ---
const categories: CategoryInput[] = reactive([
  { label: 'Life Partner (4 names)', key: 'Partner', type: 'text', values: ['', '', '', ''] },
  { label: 'Kids (4 numbers)', key: 'Kids', type: 'number', values: ['', '', '', ''] },
  { label: 'Job (4 careers)', key: 'Job', type: 'text', values: ['', '', '', ''] },
  { label: 'Salary (4 amounts)', key: 'Salary', type: 'number', values: ['', '', '', ''] },
  { label: 'Car (4 models)', key: 'Car', type: 'text', values: ['', '', '', ''] },
  { label: 'Place (4 places)', key: 'Place', type: 'text', values: ['', '', '', ''] },
]);

const MASH_OPTIONS = ['Mansion', 'Apartment', 'Shack', 'House'];

// --- Game Logic and Validation ---
const mashNumber = ref<number | null>(null);
// Creates a computed property used for validation. It automatically recalculates it's value whenever the reactive dependencies (mashNumber or categories) change.
const allCategoriesFilled = computed(() => {
  if (mashNumber.value === null || mashNumber.value < 3 || mashNumber.value > 10) return false;

  return categories.every(category =>
    category.values.every(v => String(v).trim() !== '')
  );
});

// Defines the function called when the "Start the Game!" button is clicked.
const startGame = () => {
  if (!allCategoriesFilled.value || mashNumber.value === null) return;

  const results: ResultData = {
    MASH: '', 
    Partner: '',
    Kids: '',
    Job: '',
    Salary: '',
    Car: '',
    Place: '',
  };

  // Populate results with the initial options (all 4 choices)
  categories.forEach(category => {
    // For the initial elimination step, we combine all user inputs into one string, 
    // separated by a special character ('|') for the elimination component.
    (results[category.key] as string) = category.values.join('|');
  });

  // Include the MASH options
  results.MASH = MASH_OPTIONS.join('|');

  // Emit the 'start-game' event with the collected results to the parent component
  emit('start-game', results, mashNumber.value);
};
</script>

<template>
  <div class="a4-notebook-page">
    <div class="header-content">
      <h2>Input Your Destiny Options</h2>
    </div>

    <div class="category-grid">
      <div v-for="category in categories" :key="category.key" class="category-block">
        <h3>{{ category.label }}</h3>
        <input
          v-for="(v, index) in category.values"
          :key="index"
          v-model="category.values[index]"
          :type="category.type"
          class="input-field"
          :placeholder="`Option ${index + 1}`"
          :required="true"
        />
      </div>
    </div>

    <div class="mash-number-input">
      <h3>Magic MASH Number (3-10)</h3>
      <input 
        v-model.number="mashNumber" 
        type="number" 
        min="3" 
        max="10" 
        class="input-field mash-number"
        placeholder="Enter a number"
      />
    </div>

    <button @click="startGame" :disabled="!allCategoriesFilled" class="start-button">
      Start the Game!
    </button>
    <p v-if="!allCategoriesFilled" class="warning">Please fill all 4 options for each category and enter a valid MASH number.</p>
  </div>
</template>


<style scoped>

.category-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7px; 
  width: 100%;
  margin-top: 5px;
}

.category-block {
  padding: 0 0;
  display: flex;
  flex-direction: column;
}

.categories-grid > .category-block:last-child {
  border-bottom: none;
}

input[type="text"], 
input[type="number"],
.mash-number-input {
  background: transparent !important;
  border: none !important;
  border-radius: 0;
  font-family: 'Georgia', serif; 
  font-size: 1.2em;
  padding: 0;
  margin-bottom: 0;
  margin-top: 0;
  height: 25px; 
}

.category-block h3 {
  font-size: 1.5em;
  color: #333;
  margin-top: 10px;
  margin-bottom: 0;
}

h3 {
  font-family: 'Permanent Marker', cursive, sans-serif;
  font-size: 1.1em;
  color: #333;
  margin-top: 22px;
}

.input-field {
  width: 65%;
  padding: 8px;
  margin-bottom: 8px;
  color: #2c3e50;
  box-sizing: border-box;
}

.mash-number-input {
  padding-top: 10px;
  width: 50%;
  margin-bottom: 10px;
  color: #333;
  line-height: 0; 
  height: 75px; 
}

.start-button {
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

.start-button:disabled {
  background-color: #7f8c8d;
  cursor: not-allowed;
}

.warning {
  color: #e74c3c;
  text-align: center;
  margin-top: 8px;
}
</style>
