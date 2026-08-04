<script setup lang="ts">

</script>

<template>
  <div class="container">
    <ul role="list">
      <li class="containerx">
        <img
          class="swipeimage"
          src="https://assets.codepen.io/16327/portrait-image-8.jpg"
        >
        <div class="text">
          <h3>restart reverse scrub pin markers overwrite modifiers</h3>
        </div>
      </li>
      <li class="containerx">
        <img
          class="swipeimage"
          src="https://assets.codepen.io/16327/portrait-image-3.jpg"
        >
        <div class="text">
          <h3>toggleActions start end once refresh from to</h3>
        </div>
      </li>
      <li class="containerx">
        <img
          class="swipeimage"
          src="https://assets.codepen.io/16327/portrait-image-1.jpg"
        >
        <div class="text">
          <h3>ScrollSmoother Flip Draggable SplitText InertiaPlugin</h3>
        </div>
      </li>
      <li class="containerx">
        <img
          class="swipeimage"
          src="https://assets.codepen.io/16327/portrait-image-14.jpg"
        >
        <div class="text">
          <h3>onComplete onUpdate quickSetter quickTo utils.toArray.</h3>
        </div>
      </li>
      <li class="containerx">
        <img
          class="swipeimage"
          src="https://assets.codepen.io/16327/portrait-image-6.jpg"
        >
        <div class="text">
          <h3>Power2 Power3 Power4 Back Elastic Bounce Expo Sine</h3>
        </div>
      </li>
    </ul>
  </div>
</template>

<style>

ul {
  width: 100%;
  margin: 0;
  padding: 0;
}

.containerx {
  display: inline-block;
  border-bottom: 2px solid var(--color-surface25);
  width: 100%;
  padding: 2rem;
}

.containerx img.swipeimage {
  position: fixed;
  top: 0;
  left: 0;
  width: 350px;
  height: 350px;
  object-fit: cover;
  transform: translateX(-50%) translateY(-50%);
  z-index: 9;
  opacity: 0;
  visibily: hidden;
  pointer-events: none;
}
</style>
