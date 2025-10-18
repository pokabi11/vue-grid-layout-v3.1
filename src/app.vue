<script setup>
import {
  reactive,
  onMounted,
  ref,
} from 'vue';
import GridItem from './components/grid-item.vue';
import GridLayout from './components/grid-layout.vue';
import TestElement from './test-element.vue';
import Dashboard from './views/pages/Dashboard.vue';
// import DragFromOutside from './drag-from-outside.vue';
import { getDocumentDir, setDocumentDir } from './helpers/dom';

const showDashboard = ref(true);

const testLayout = [
  { x: 0, y: 0, w: 2, h: 2, i: '0', resizable: true, draggable: true, static: false, minY: 0, maxY: 2 },
  { x: 2, y: 0, w: 2, h: 4, i: '1', resizable: null, draggable: null, static: true },
  { x: 4, y: 0, w: 2, h: 5, i: '2', resizable: false, draggable: true, static: false, minX: 4, maxX: 4, minW: 2, maxW: 2, preserveAspectRatio: true },
  { x: 6, y: 0, w: 2, h: 3, i: '3', resizable: false, draggable: true, static: false, preserveAspectRatio: true },
  { x: 8, y: 0, w: 2, h: 3, i: '4', resizable: false, draggable: true, static: false },
  { x: 10, y: 0, w: 2, h: 3, i: '5', resizable: false, draggable: true, static: false },
  { x: 0, y: 5, w: 2, h: 5, i: '6', resizable: false, draggable: true, static: false },
  { x: 2, y: 5, w: 2, h: 5, i: '7', resizable: false, draggable: true, static: false },
  { x: 4, y: 5, w: 2, h: 5, i: '8', resizable: false, draggable: true, static: false },
  { x: 6, y: 3, w: 2, h: 4, i: '9', resizable: false, draggable: true, static: true },
  { x: 8, y: 4, w: 2, h: 4, i: '10', resizable: false, draggable: true, static: false },
  { x: 10, y: 4, w: 2, h: 4, i: '11', resizable: false, draggable: true, static: false, minY: 4 },
  { x: 0, y: 10, w: 2, h: 5, i: '12', resizable: false, draggable: true, static: false },
  { x: 2, y: 10, w: 2, h: 5, i: '13', resizable: false, draggable: true, static: false },
  { x: 4, y: 8, w: 2, h: 4, i: '14', resizable: false, draggable: true, static: false },
  { x: 6, y: 8, w: 2, h: 4, i: '15', resizable: false, draggable: true, static: false },
  { x: 8, y: 10, w: 2, h: 5, i: '16', resizable: false, draggable: true, static: false },
  { x: 10, y: 4, w: 2, h: 2, i: '17', resizable: false, draggable: true, static: false },
  { x: 0, y: 9, w: 2, h: 3, i: '18', resizable: false, draggable: true, static: false },
  { x: 2, y: 6, w: 2, h: 2, i: '19', resizable: false, draggable: true, static: false },
];

const state = reactive({
  layout: JSON.parse(JSON.stringify(testLayout)),
  layout2: JSON.parse(JSON.stringify(testLayout)),
  draggable: true,
  resizable: true,
  mirrored: false,
  responsive: true,
  bounded: false,
  transformScale: 1,
  preventCollision: false,
  compact: true,
  restoreOnDrag: true,
  rowHeight: 30,
  colNum: 12,
  index: 0,
  marginX: 10,
  marginY: 10,
  dragFromOutside: true,
});

// Drag from outside toolbox items
const toolboxItems = [
  { id: 'widget1', label: 'Small', w: 2, h: 2 },
  { id: 'widget2', label: 'Medium', w: 3, h: 3 },
  { id: 'widget3', label: 'Large', w: 4, h: 4 },
  { id: 'widget4', label: 'Wide', w: 6, h: 2 },
];

let draggedItem = null;

let layoutRef;

onMounted(() => {
  state.index = state.layout.length;
  console.info(layoutRef);
});

// function clicked()  {
//   window.alert("CLICK!");
// }

function increaseWidth() {
  let width = document.getElementById('grid-layout-test').offsetWidth;
  width += 20;
  document.getElementById('grid-layout-test').style.width = `${width}px`;
}

function decreaseWidth() {
  let width = document.getElementById('grid-layout-test').offsetWidth;
  width -= 20;
  document.getElementById('grid-layout-test').style.width = `${width}px`;
}

function scaleHalf() {
  state.transformScale = 0.5;
  document.getElementById('grid-layout-test').style.transform = 'scale(0.5)';
}

function scaleThreeQuarters() {
  state.transformScale = 0.75;
  document.getElementById('grid-layout-test').style.transform = 'scale(0.75)';
}

function scaleIdentity() {
  state.transformScale = 1;
  document.getElementById('grid-layout-test').style.transform = 'scale(1)';
}

function removeItem(i) {
  // console.info(`### REMOVE ${i}`);
  const index = state.layout.map(item => item.i).indexOf(i);
  state.layout.splice(index, 1);
}

function addItem() {
  // let self = state;
  // console.info("### LENGTH: " + state.layout.length);
  const item = { x: 0, y: 0, w: 2, h: 2, i: `${state.index}`, whatever: 'bbb' };
  state.index++;
  state.layout.push(item);
}

function addItemDynamically() {
  const x = Math.round(Math.random() * (state.colNum || 12)); // (state.layout.length * 2) % (state.colNum || 12);
  const y = Math.round(Math.random() * 100); // state.layout.length + (state.colNum || 12);
  // console.info(`X=${x} Y=${y}`);
  const item = {
    x,
    y,
    w: 2,
    h: 2,
    i: `${state.index}`,
  };
  state.index++;
  state.layout.push(item);
}

function move(i, newX, newY) {
  console.info(`MOVE i=${i}, X=${newX}, Y=${newY}`);
}

function resize(i, newH, newW, newHPx, newWPx) {
  console.info(`RESIZE i=${i}, H=${newH}, W=${newW}, H(px)=${newHPx}, W(px)=${newWPx}`);
}

function moved(i, newX, newY) {
  console.info(`### MOVED i=${i}, X=${newX}, Y=${newY}`);
}

function resized(i, newH, newW, newHPx, newWPx) {
  console.info(`### RESIZED i=${i}, H=${newH}, W=${newW}, H(px)=${newHPx}, W(px)=${newWPx}`);
}

function containerResized(i, newH, newW, newHPx, newWPx) {
  console.info(`### CONTAINER RESIZED i=${i}, H=${newH}, W=${newW}, H(px)=${newHPx}, W(px)=${newWPx}`);
}

/**
 * Add change direction button
 */
function changeDirection() {
  const documentDirection = getDocumentDir();
  let toggle = '';
  if (documentDirection === 'rtl') {
    toggle = 'ltr';
  } else {
    toggle = 'rtl';
  }
  setDocumentDir(toggle);
  state.mirrored = toggle === 'rtl';
}

function layoutCreatedEvent(newLayout) {
  console.info('Created layout: ', newLayout);
}

function layoutBeforeMountEvent(newLayout) {
  console.info('beforeMount layout: ', newLayout);
}

function layoutMountedEvent(newLayout) {
  console.info('Mounted layout: ', newLayout);
}

function layoutReadyEvent(newLayout) {
  console.info('Ready layout: ', newLayout);
}

function layoutUpdatedEvent(newLayout) {
  console.info('Updated layout: ', newLayout);
}
function breakpointChangedEvent(newBreakpoint, newLayout) {
  console.info('breakpoint changed breakpoint=', newBreakpoint, ', layout: ', newLayout);
}
function setRef(e) {
  layoutRef = e;
}

// Drag from outside handlers
function onToolboxDragStart(event, item) {
  const baseId = `drag-${Date.now()}`;

  draggedItem = {
    i: baseId,
    w: item.w,
    h: item.h,
    label: item.label,
  };

  if (layoutRef) {
    layoutRef.dragFromOutsideStart(event, draggedItem);
  }

  event.dataTransfer.effectAllowed = 'move';
  event.dataTransfer.setData('text/plain', item.id);
}

function onToolboxDrag(event) {
  if (event.clientX === 0 && event.clientY === 0) {
    return;
  }

  if (layoutRef && draggedItem) {
    layoutRef.dragFromOutsideMove(event);
  }
}

function onToolboxDragEnd(event) {
  if (layoutRef && draggedItem) {
    layoutRef.dragFromOutsideEnd(event);
  }
}

function onDropFromOutside(event, item, gridPosition) {
  // If gridPosition is null, the drop was outside the grid - cancel the operation
  if (!gridPosition) {
    console.info('### DROP CANCELLED: Item dropped outside grid');
    draggedItem = null;
    return;
  }

  console.info(`### DROPPED FROM OUTSIDE: ${item.i} at X=${gridPosition.x}, Y=${gridPosition.y}`);

  // Add the item to the grid
  state.layout.push({
    x: gridPosition.x,
    y: gridPosition.y,
    w: item.w,
    h: item.h,
    i: item.i,
  });

  draggedItem = null;
}
</script>
<template>
  <div id="app">
    <div style="text-align: center; padding: 20px; background: #f5f5f5; border-bottom: 2px solid #ddd;">
      <h1 style="margin: 0 0 15px 0;">Vue Grid Layout</h1>
      <button
        @click="showDashboard = !showDashboard"
        style="padding: 10px 20px; font-size: 14px; cursor: pointer; background: #1976d2; color: white; border: none; border-radius: 4px; font-weight: bold;"
      >
        {{ showDashboard ? 'Show Test Demo' : 'Show Dashboard Demo' }}
      </button>
    </div>

    <Dashboard v-if="showDashboard" />

    <div v-else>
    <div>
      <div class="layoutJSON">
        <div class="columns">
          <div class="layoutItem" v-for="item in state.layout" :key="item.i">
            <b>{{item.i}}</b>:{{item}}
          </div>
        </div>
      </div>
    </div>
    <div id="control-panel">
      <button @click="decreaseWidth">Decrease Width</button>
      <button @click="increaseWidth">Increase Width</button>
      <button @click="scaleHalf">Scale x0.5</button>
      <button @click="scaleThreeQuarters">Scale x0.75</button>
      <button @click="scaleIdentity">Scale x1.0</button>
      <button @click="addItem">Add an item</button>
      <button @click="addItemDynamically">Add an item dynamically</button>
      <!-- Add to show rtl support -->
      <button @click="changeDirection">Change Direction</button>
      <input type="checkbox" v-model="state.draggable" /> Draggable
      <input type="checkbox" v-model="state.resizable"> Resizable
      <input type="checkbox" v-model="state.mirrored"> Mirrored
      <input type="checkbox" v-model="state.bounded"> Bounded
      <input type="checkbox" v-model="state.responsive"> Responsive
      <input type="checkbox" v-model="state.preventCollision"> Prevent Collision
      <input type="checkbox" v-model="state.compact"> Vertical Compact
      <input type="checkbox" v-model="state.dragFromOutside"> Drag From Outside
      <div style="margin-top: 10px;margin-bottom: 10px;">
        Row Height: <input type="number" v-model="state.rowHeight">
        Col nums: <input type="number" v-model="state.colNum">
        Margin x: <input type="number" v-model="state.marginX">
        Margin y: <input type="number" v-model="state.marginY">
      </div>
    </div>

    <!-- Drag from outside toolbox -->
    <div v-if="state.dragFromOutside" class="toolbox">
      <h3>Drag Items Into Grid:</h3>
      <div class="toolbox-items">
        <div
          v-for="item in toolboxItems"
          :key="item.id"
          class="toolbox-item"
          draggable="true"
          @dragstart="onToolboxDragStart($event, item)"
          @drag="onToolboxDrag"
          @dragend="onToolboxDragEnd"
        >
          <div class="toolbox-item-label">{{ item.label }}</div>
          <div class="toolbox-item-size">{{ item.w }}×{{ item.h }}</div>
        </div>
      </div>
    </div>
    <GridLayout :ref="setRef"
      id="grid-layout-test"
      :margin="[parseInt(state.marginX), parseInt(state.marginY)]"
      v-model:layout="state.layout"
      :col-num="parseInt(state.colNum)"
      :row-height="state.rowHeight"
      :is-draggable="state.draggable"
      :is-resizable="state.resizable"
      :is-mirrored="state.mirrored"
      :is-bounded="state.bounded"
      :prevent-collision="state.preventCollision"
      :vertical-compact="state.compact"
      :restore-on-drag="state.restoreOnDrag"
      :use-css-transforms="true"
      :responsive="state.responsive"
      :transform-scale="state.transformScale"
      :is-drag-from-outside="state.dragFromOutside"
      @layout-created="layoutCreatedEvent"
      @layout-before-mount="layoutBeforeMountEvent"
      @layout-mounted="layoutMountedEvent"
      @layout-ready="layoutReadyEvent"
      @layout-updated="layoutUpdatedEvent"
      @breakpoint-changed="breakpointChangedEvent"
      @drag-from-outside-end="onDropFromOutside"
    >
      <GridItem v-for="item in state.layout"
        :key="item.i"
        :static="item.static"
        :x="item.x"
        :y="item.y"
        :w="item.w"
        :h="item.h"
        :i="item.i"
        :min-w="item.minW"
        :max-w="item.maxW"
        :min-x="item.minX"
        :max-x="item.maxX"
        :min-y="item.minY"
        :max-y="item.maxY"
        :preserve-aspect-ratio="item.preserveAspectRatio"
        @resize="resize"
        @move="move"
        @resized="resized"
        @container-resized="containerResized"
        @moved="moved"
      >
        <TestElement :text="item.i" @remove-item="removeItem($event)" />
      </GridItem>
    </GridLayout>
    <hr/>
    <!--DragFromOutside /-->
    </div>
  </div>
</template>
<style scoped>
#app {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  color: #2c3e50;
}
.vue-grid-layout {
  background: #eee;
}

.vue-grid-item:not(.vue-grid-placeholder) {
  background: #ccc;
  border: 1px solid black;
}

.vue-grid-item.static {
    background: #cce;
}

.vue-grid-item .text {
  font-size: 24px;
  text-align: center;
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  margin: auto;
  height: 100%;
  width: 100%;
}
.vue-grid-item .remove {
  position: absolute;
  right: 2px;
  top: 0;
  cursor: pointer;
}

/* Drag from outside toolbox styles */
.toolbox {
  margin: 20px 0;
  padding: 15px;
  background: #f8f9fa;
  border: 2px dashed #6c757d;
  border-radius: 8px;
}

.toolbox h3 {
  margin-top: 0;
  margin-bottom: 15px;
  color: #495057;
  font-size: 16px;
}

.toolbox-items {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.toolbox-item {
  padding: 12px 20px;
  background: green;
  color: white;
  border-radius: 6px;
  cursor: move;
  text-align: center;
  font-weight: bold;
  transition: all 0.3s ease;
  user-select: none;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  min-width: 80px;
}

.toolbox-item:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.toolbox-item:active {
  transform: scale(0.95);
  opacity: 0.8;
}

.toolbox-item-label {
  font-size: 14px;
  margin-bottom: 4px;
}

.toolbox-item-size {
  font-size: 11px;
  opacity: 0.9;
  font-weight: normal;
}

.toolbox-item-badge {
  margin-top: 4px;
  font-size: 9px;
  background: rgba(255, 255, 255, 0.3);
  padding: 2px 6px;
  border-radius: 10px;
  display: inline-block;
}

/* Make placeholder more visible during drag from outside */
.vue-grid-item.vue-grid-placeholder {
  background: rgba(102, 126, 234, 0.4) !important;
  border: 3px dashed #667eea !important;
  animation: pulse 1s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 0.4;
  }
  50% {
    opacity: 0.7;
  }
}
</style>
