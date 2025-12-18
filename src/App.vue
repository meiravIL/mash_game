
<script setup lang="ts">
// This component manages the overall game flow, determines which child component is currently visible (Input, Elimination, or Result), and holds the persistent game data.
import { ref } from 'vue';
import MashInput from '@/components/MashInput.vue';
import MashEliminator from '@/components/MashEliminator.vue';
import MashResult from '@/components/MashResult.vue';
import type { ResultData } from '@/types';

// Game States: 1: Input, 2: Elimination, 3: Result
const gameState = ref(1);

const initialGameData = ref<ResultData | null>(null);
const mashNumber = ref(0);
const finalResult = ref<ResultData | null>(null);

// --- State Handlers ---

const handleStartGame = (data: ResultData, mashNumberValue: number) => {
  mashNumber.value = mashNumberValue
  initialGameData.value = data;
  gameState.value = 2; // Move to Elimination
};

const handleGameOver = (data: ResultData) => {
  finalResult.value = data;
  gameState.value = 3; // Move to Result
};

const resetGame = () => {
  gameState.value = 1;
  initialGameData.value = null;
  mashNumber.value = 0;
  finalResult.value = null;
};
</script>


<template>
  <div id="app">
    <header>
      <h1>MASH GAME</h1>
      <p class="tagline">Mansion • Apartment • Shack • House</p>
    </header>

    <main>
      <MashInput 
        v-if="gameState === 1" 
        @start-game="handleStartGame"
      />
      
      <MashEliminator
        v-else-if="gameState === 2 && initialGameData"
        :initial-data="initialGameData"
        :mash-number="mashNumber"
        @game-over="handleGameOver"
      />
      
      <MashResult
        v-else-if="gameState === 3 && finalResult"
        :final-result="finalResult"
        @reset="resetGame"
      />
    </main>
  </div>
</template>


<style>

#app {
  font-family: 'Permanent Marker', cursive;
  background-color: beige;
  min-height: 100vh;
  color: black;
}

.a4-notebook-page {
  /* Mimic A4 dimensions, but responsive */
  max-width: 800px;
  min-height: 600px;
  margin: 10px auto;
  padding: 5px 40px; 
  position: relative;
  
  background-color: #fffaf0; 
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  background-image: 
    /* The repeating horizontal blue lines */
    repeating-linear-gradient(
      transparent, 
      transparent 24px, 
      #cceeff 24px, 
      #cceeff 25px
    );
  background-size: 100% 25px;
  border-left: 2px solid #ff7f7f;
  border-right: 1px solid #cceeff;
}

.header-content {
  text-align: center;
}

header {
  text-align: center;
  padding: 5px 0;
}

h1 {
  color: #42b883; 
  font-size: 3em;
  margin-bottom: 5px;
}

h2 {
  font-family: 'Permanent Marker', cursive, sans-serif; 
  font-size: 1.1em;
  color: #7f8c8d;
  margin-bottom: 5px;
  margin-top: 0;
}

.tagline {
  color: black;
  font-size: 1.2em;
}

main {
  padding: 1px 0;
}
</style>
