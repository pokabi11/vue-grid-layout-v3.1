<template>
  <q-layout view="hHh lpR fFf">
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-btn
          dense
          flat
          round
          icon="menu"
          @click="drawerOpen = !drawerOpen"
        />
        <q-toolbar-title>
          Grid Layout Dashboard
        </q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="drawerOpen"
      show-if-above
      :width="280"
      :breakpoint="500"
      bordered
      class="bg-grey-2"
    >
      <q-scroll-area class="fit">
        <div class="q-pa-md">
          <div class="text-h6 q-mb-md">Available Widgets</div>
          <div class="text-caption text-grey-7 q-mb-md">
            Drag widgets into the dashboard
          </div>

          <div class="widgets-list">
            <div
              v-for="widget in availableWidgets"
              :key="widget.id"
              class="widget-card-wrapper q-mb-md"
              :draggable="true"
              @dragstart="handleDragStart($event, widget)"
              @drag="handleDrag"
              @dragend="handleDragEnd"
            >
              <q-card class="widget-card cursor-move">
                <q-card-section class="text-center">
                  <q-icon :name="widget.icon" size="32px" :color="widget.color" />
                  <div class="text-subtitle2 q-mt-sm">{{ widget.title }}</div>
                  <div class="text-caption text-grey-6">{{ widget.description }}</div>
                </q-card-section>
              </q-card>
            </div>
          </div>
        </div>
      </q-scroll-area>
    </q-drawer>

    <q-page-container>
      <q-page class="q-pa-md">
        <grid-layout
          ref="gridLayoutRef"
          v-model:layout="layout"
          :col-num="12"
          :row-height="60"
          :is-draggable="true"
          :is-resizable="true"
          :vertical-compact="true"
          :use-css-transforms="true"
          :is-drag-from-outside="true"
          @drag-from-outside-start="handleDragFromOutsideStart"
          @drag-from-outside-move="handleDragFromOutsideMove"
          @drag-from-outside-end="handleDragFromOutsideEnd"
        >
          <grid-item
            v-for="item in layout"
            :key="item.i"
            :x="item.x"
            :y="item.y"
            :w="item.w"
            :h="item.h"
            :i="item.i"
            :static="item.static"
          >
            <q-card class="fit">
              <q-card-section class="bg-primary text-white row items-center">
                <q-icon :name="item.icon" size="24px" class="q-mr-sm" />
                <div class="text-subtitle1">{{ item.title }}</div>
                <q-space />
                <q-btn
                  flat
                  dense
                  round
                  icon="close"
                  size="sm"
                  @click="removeItem(item.i)"
                />
              </q-card-section>
              <q-card-section>
                <div class="text-body2">
                  {{ item.content }}
                </div>
              </q-card-section>
            </q-card>
          </grid-item>
        </grid-layout>
      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue';
import { GridLayout, GridItem } from '@/components';

const drawerOpen = ref(true);
const gridLayoutRef = ref(null);

// Available widgets that can be dragged into the dashboard
const availableWidgets = ref([
  {
    id: 'chart',
    title: 'Chart Widget',
    description: 'Display charts and graphs',
    icon: 'bar_chart',
    color: 'blue',
    w: 4,
    h: 3,
  },
  {
    id: 'stats',
    title: 'Stats Widget',
    description: 'Show statistics',
    icon: 'analytics',
    color: 'green',
    w: 3,
    h: 2,
  },
  {
    id: 'calendar',
    title: 'Calendar Widget',
    description: 'Calendar view',
    icon: 'calendar_month',
    color: 'purple',
    w: 4,
    h: 4,
  },
  {
    id: 'tasks',
    title: 'Tasks Widget',
    description: 'Task list',
    icon: 'checklist',
    color: 'orange',
    w: 3,
    h: 3,
  },
  {
    id: 'notes',
    title: 'Notes Widget',
    description: 'Quick notes',
    icon: 'note',
    color: 'amber',
    w: 3,
    h: 2,
  },
  {
    id: 'weather',
    title: 'Weather Widget',
    description: 'Weather forecast',
    icon: 'wb_sunny',
    color: 'light-blue',
    w: 2,
    h: 2,
  },
]);

// Layout items currently in the dashboard
const layout = ref([
  {
    x: 0,
    y: 0,
    w: 4,
    h: 3,
    i: 'demo-1',
    title: 'Demo Chart',
    icon: 'bar_chart',
    content: 'This is a demo chart widget. Drag widgets from the drawer to add more!',
  },
  {
    x: 4,
    y: 0,
    w: 3,
    h: 2,
    i: 'demo-2',
    title: 'Demo Stats',
    icon: 'analytics',
    content: 'Statistics and metrics displayed here.',
  },
]);

let draggedWidget = null;
let draggedItem = null;
let itemIdCounter = 0;

const handleDragStart = (event, widget) => {
  draggedWidget = widget;

  // Create a new unique item for this drag operation
  draggedItem = {
    i: `${widget.id}-${Date.now()}-${itemIdCounter++}`,
    w: widget.w,
    h: widget.h,
  };

  // Call the grid layout's drag from outside start method
  if (gridLayoutRef.value) {
    gridLayoutRef.value.dragFromOutsideStart(event, draggedItem);
  }

  // Set drag data
  event.dataTransfer.effectAllowed = 'move';
  event.dataTransfer.setData('text/plain', widget.id);
};

const handleDrag = (event) => {
  // Skip if coordinates are 0,0 (happens at the end of drag)
  if (event.clientX === 0 && event.clientY === 0) {
    return;
  }

  // Call the grid layout's drag from outside move method
  if (gridLayoutRef.value && draggedWidget) {
    gridLayoutRef.value.dragFromOutsideMove(event);
  }
};

const handleDragEnd = (event) => {
  // Call the grid layout's drag from outside end method
  if (gridLayoutRef.value && draggedWidget) {
    gridLayoutRef.value.dragFromOutsideEnd(event);
  }
  draggedWidget = null;
  draggedItem = null;
};

const handleDragFromOutsideStart = (event, item, gridPosition) => {
  console.log('Drag from outside started:', item, gridPosition);
};

const handleDragFromOutsideMove = (event, item, gridPosition) => {
  // gridPosition will be null if dragging outside the grid
  if (gridPosition) {
    console.log('Dragging over grid at:', gridPosition);
  }
};

const handleDragFromOutsideEnd = (event, item, gridPosition) => {
  // If gridPosition is null, the item was dropped outside the grid
  if (gridPosition && draggedWidget && draggedItem) {
    // Add the new item to the layout
    const newItem = {
      i: draggedItem.i,
      x: gridPosition.x,
      y: gridPosition.y,
      w: draggedItem.w,
      h: draggedItem.h,
      title: draggedWidget.title,
      icon: draggedWidget.icon,
      content: `${draggedWidget.description} - Added at ${new Date().toLocaleTimeString()}`,
    };

    layout.value.push(newItem);
    console.log('Item added to dashboard:', newItem);
  } else {
    console.log('Item dropped outside grid, operation cancelled');
  }

  draggedWidget = null;
  draggedItem = null;
};

const removeItem = (itemId) => {
  layout.value = layout.value.filter(item => item.i !== itemId);
};
</script>

<style scoped>
.widget-card-wrapper {
  cursor: move;
  user-select: none;
}

.widget-card {
  transition: all 0.3s ease;
  border: 2px solid transparent;
  pointer-events: none;
}

.widget-card-wrapper:hover .widget-card {
  border-color: #1976d2;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.widget-card-wrapper:active {
  cursor: grabbing;
}

.widget-card-wrapper:active .widget-card {
  opacity: 0.5;
}

.widgets-list {
  user-select: none;
}
</style>
