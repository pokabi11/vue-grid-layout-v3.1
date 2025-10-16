<template>
  <div class="drag-from-outside-demo">
    <div class="toolbar">
      <h3>Drag items from here into the grid:</h3>
      <div class="draggable-items">
        <div
          v-for="item in toolboxItems"
          :key="item.id"
          class="draggable-item"
          draggable="true"
          @dragstart="onDragStart($event, item)"
          @drag="onDrag"
          @dragend="onDragEnd"
        >
          {{ item.label }}
          <br />
          <small>({{ item.w }}x{{ item.h }})</small>
        </div>
      </div>
    </div>

    <div class="grid-container">
      <GridLayout
        ref="gridLayoutRef"
        v-model:layout="layout"
        :col-num="12"
        :row-height="30"
        :is-draggable="true"
        :is-resizable="true"
        :vertical-compact="true"
        :margin="[10, 10]"
        :use-css-transforms="true"
        :is-drag-from-outside="true"
        @drag-from-outside-end="onDropFromOutside"
        @drag-from-outside-move="onDragOverGrid"
      >
        <GridItem
          v-for="item in layout"
          :key="item.i"
          :x="item.x"
          :y="item.y"
          :w="item.w"
          :h="item.h"
          :i="item.i"
        >
          <div class="grid-item-content">
            {{ item.i }}
          </div>
        </GridItem>
      </GridLayout>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { GridLayout, GridItem } from './components';

const gridLayoutRef = ref(null);
const layout = ref([
  { x: 0, y: 0, w: 2, h: 2, i: '0' },
  { x: 2, y: 0, w: 2, h: 4, i: '1' },
  { x: 4, y: 0, w: 2, h: 5, i: '2' },
]);

const toolboxItems = ref([
  { id: 'item1', label: 'Small Widget', w: 2, h: 2 },
  { id: 'item2', label: 'Medium Widget', w: 3, h: 3 },
  { id: 'item3', label: 'Large Widget', w: 4, h: 4 },
  { id: 'item4', label: 'Wide Widget', w: 6, h: 2 },
]);

let draggedItem = null;

function onDragStart(event, item) {
  // Store the item being dragged
  draggedItem = {
    i: `dropped-${Date.now()}`, // Generate unique ID for new item
    w: item.w,
    h: item.h,
    label: item.label,
  };

  // Call the grid layout's drag from outside start method
  if (gridLayoutRef.value) {
    gridLayoutRef.value.dragFromOutsideStart(event, draggedItem);
  }

  // For browsers that support it, set drag data
  event.dataTransfer.effectAllowed = 'move';
  event.dataTransfer.setData('text/plain', item.id);
}

function onDrag(event) {
  // Update mouse position and notify grid
  if (event.clientX === 0 && event.clientY === 0) {
    // Ignore the final drag event (when mouse is released)
    return;
  }

  if (gridLayoutRef.value && draggedItem) {
    gridLayoutRef.value.dragFromOutsideMove(event);
  }
}

function onDragEnd(event) {
  // Notify grid that drag has ended
  if (gridLayoutRef.value && draggedItem) {
    gridLayoutRef.value.dragFromOutsideEnd(event);
  }
}

function onDropFromOutside(event, item, gridPosition) {
  // If gridPosition is null, the drop was outside the grid - cancel
  if (!gridPosition) {
    console.log('Drop cancelled: Item dropped outside grid');
    draggedItem = null;
    return;
  }

  // Add the dropped item to the layout
  console.log('Dropped item at position:', gridPosition);

  layout.value.push({
    x: gridPosition.x,
    y: gridPosition.y,
    w: item.w,
    h: item.h,
    i: item.i,
  });

  draggedItem = null;
}

function onDragOverGrid(event, item, gridPosition) {
  // Optional: track position while dragging over grid
  console.log('Dragging over grid at:', gridPosition);
}
</script>

<style scoped>
.drag-from-outside-demo {
  display: flex;
  gap: 20px;
  height: 100vh;
  padding: 20px;
}

.toolbar {
  width: 250px;
  flex-shrink: 0;
  border: 2px dashed #ccc;
  border-radius: 8px;
  padding: 15px;
  background: #f9f9f9;
}

.toolbar h3 {
  margin-top: 0;
  font-size: 14px;
  color: #555;
}

.draggable-items {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.draggable-item {
  padding: 15px;
  background: #4a90e2;
  color: white;
  border-radius: 6px;
  cursor: move;
  text-align: center;
  font-weight: bold;
  transition: transform 0.2s, box-shadow 0.2s;
  user-select: none;
}

.draggable-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.draggable-item:active {
  transform: scale(0.98);
  opacity: 0.7;
}

.grid-container {
  flex: 1;
  border: 2px solid #ddd;
  border-radius: 8px;
  padding: 10px;
  background: #fff;
  overflow: auto;
}

.grid-item-content {
  width: 100%;
  height: 100%;
  background: #e3f2fd;
  border: 1px solid #2196f3;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  color: #1976d2;
}

:deep(.vue-grid-item) {
  border: 1px solid #ddd;
  background: white;
}

:deep(.vue-grid-item.vue-grid-placeholder) {
  background: rgba(74, 144, 226, 0.3);
  border: 2px dashed #4a90e2;
}
</style>
