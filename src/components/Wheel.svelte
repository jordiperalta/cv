<script>
  import { onMount } from 'svelte';
  import WheelArc from './WheelArc.svelte';
  import WheelRadius from './WheelRadius.svelte';
  import WheelResolution from './WheelResolution.svelte';
  import DocumentLine from './DocumentLine.svelte';
  import portraitPhoto from '../../assets/profile.jpg';
  import compositePhoto from '../../assets/composite.png';
  import { _ } from 'svelte-i18n';
  import { commonLabels } from '../../data/common.js';
  import { desktopProfilePhoto, profileResolution, resolutionMin, resolutionMax } from '../profileResolution.js';

  export let mobile = false;
  export let photo = false;

  let canvas;
  let portraitCanvas;
  let enlargedCanvas;
  let profileDialog;
  const size = 120;
  const canvasSize = 1200;
  const resolutionMiddle = 30;
  let profileImage;
  let compositeImage;
  let portraitImage;
  $: showPhoto = mobile ? photo : $desktopProfilePhoto;
  $: profileImage = showPhoto ? portraitImage : compositeImage;

  function getPixelResolution(rangeValue) {
    const midpoint = (resolutionMin + resolutionMax) / 2;

    if (rangeValue <= midpoint) {
      const progress = (rangeValue - resolutionMin) / (midpoint - resolutionMin);
      return Math.round(resolutionMin * (resolutionMiddle / resolutionMin) ** progress);
    }

    const progress = (rangeValue - midpoint) / (resolutionMax - midpoint);
    return Math.round(resolutionMiddle * (resolutionMax / resolutionMiddle) ** progress);
  }

  function drawPixelatedImage(image, resolutionValue, targetCanvas) {
    const pixelResolution = getPixelResolution(resolutionValue);
    const sourceCanvas = document.createElement('canvas');
    sourceCanvas.width = pixelResolution;
    sourceCanvas.height = pixelResolution;

    const sourceContext = sourceCanvas.getContext('2d');
    const targetContext = targetCanvas.getContext('2d');
    targetContext.clearRect(0, 0, canvasSize, canvasSize);
    targetContext.imageSmoothingEnabled = false;
    sourceContext.drawImage(image, 0, 0, pixelResolution, pixelResolution);
    targetContext.drawImage(
      sourceCanvas,
      0, 0, pixelResolution, pixelResolution,
      0, 0, canvasSize, canvasSize,
    );
  }

  $: if (compositeImage && canvas && $profileResolution) {
    drawPixelatedImage(compositeImage, $profileResolution, canvas);
  }

  $: if (portraitImage && portraitCanvas && $profileResolution) {
    drawPixelatedImage(portraitImage, $profileResolution, portraitCanvas);
  }

  $: if (profileImage && enlargedCanvas && $profileResolution) {
    drawPixelatedImage(profileImage, $profileResolution, enlargedCanvas);
  }

  onMount(() => {
    const composite = new Image();
    const portrait = new Image();
    composite.addEventListener('load', () => (compositeImage = composite));
    portrait.addEventListener('load', () => (portraitImage = portrait));
    composite.src = compositePhoto;
    portrait.src = portraitPhoto;
  });
</script>

<div class="wheel" class:mobile-wheel={mobile}>
  <button
    class="wheel-profile-frame"
    type="button"
    class:photo-state={showPhoto}
    aria-disabled={showPhoto}
    tabindex={showPhoto ? -1 : undefined}
    aria-label={$_(commonLabels.pixelatedProfile)}
    onclick={(event) => { if (!showPhoto) { if (mobile) event.stopPropagation(); profileDialog.showModal(); } }}
    style="height: {size}px; width: {size}px; margin-top: -{size/2}px; margin-left: -{size/2}px;"
  >
    <canvas
      bind:this={canvas}
      class="wheel-profile"
      width={canvasSize}
      height={canvasSize}
      style="width: {size}px; height: {size}px;"
      aria-label={$_(commonLabels.pixelatedProfile)}
    ></canvas>
    <canvas
      bind:this={portraitCanvas}
      class="wheel-profile portrait-layer"
      class:visible={showPhoto && !!portraitImage}
      width={canvasSize}
      height={canvasSize}
      style="width: {size}px; height: {size}px;"
      aria-hidden="true"
    ></canvas>
  </button>
   
  <WheelArc size={size} startAngle={140} endAngle={196} color="#485e88" />
  <WheelRadius inner={size} angle={140} length={30.8} color="#485e88" />
  <DocumentLine x1={0.25} y1={15.4} x2={38.35} y2={15.4} endXOffset={50} startColor="#485e88" endColor="#485e88"/>
  <WheelArc size={size} startAngle={205} endAngle={256} color="#ffdd22" />
  <WheelArc size={size} startAngle={265} endAngle={325} color="#cc1931" />
  <WheelRadius inner={size} angle={325} length={30} color="#cc1931" />
  <DocumentLine x1={59.3} y1={4.0} x2={59.3} y2={1.0} startXOffset={50} endXOffset={50} startColor="#cc1931" endColor="#cc1931"/>
  <WheelArc size={size} startAngle={334} endAngle={30} color="#555555" />
  <DocumentLine x1={56.9} y1={12.63} x2={67.4} y2={14.8} startXOffset={50} startColor="#555555" endColor="#555555"/>
  <DocumentLine x1={61.15} y1={14.87} x2={67.45} y2={13.27} startXOffset={50} startColor="#555555" endColor="#555555"/>
  <DocumentLine x1={61.1} y1={13.35} x2={90} y2={13.35} startXOffset={50} startColor="#555555" endColor="#555555"/>
  <DocumentLine x1={83.6} y1={13.35} x2={98} y2={13.35} startXOffset={50} startColor="#555555" endColor="#55555500"/>
  <WheelResolution x1={60.5} y1={13.25} x2={92} y2={13.25} startXOffset={50} endXOffset={50} min={resolutionMin} max={resolutionMax} bind:value={$profileResolution} />
  <WheelArc size={size} startAngle={39} endAngle={132} color="#10AF40" />
  <WheelRadius inner={size} angle={39} length={95.5} color="#10AF40" />
  <DocumentLine x1={45} y1={18.9} x2={71.45} y2={18.9} startXOffset={0} startColor="#08714f" endColor="#10AF40"/>
  <DocumentLine x1={36.075} y1={18.9} x2={45} y2={18.9} startXOffset={0} startColor="#08714f00" endColor="#08714fff"/>
</div>

<dialog
  bind:this={profileDialog}
  class="profile-dialog"
  aria-label={$_(commonLabels.pixelatedProfile)}
  onclick={(event) => { event.stopPropagation(); if (event.target === profileDialog) profileDialog.close(); }}
>
  <button class="profile-dialog-close" type="button" aria-label={$_(commonLabels.closeDialog)} onclick={() => profileDialog.close()}>&times;</button>
  <canvas bind:this={enlargedCanvas} class="enlarged-profile" width={canvasSize} height={canvasSize} aria-label={$_(commonLabels.pixelatedProfile)}></canvas>
</dialog>

<style>
  .mobile-wheel {
    display: none;
  }

  @media screen and (max-width: 600px) {
    .wheel.mobile-wheel {
      display: block;
      top: 50%;
      left: 50%;
    }

    .mobile-wheel .wheel-profile-frame {
      transform: scale(.875);
    }

    .mobile-wheel :global(.wheel-arch),
    .mobile-wheel :global(.wheel-radius),
    .mobile-wheel :global(.document-line-layer),
    .mobile-wheel :global(.wheel-range-layer) {
      display: none;
    }
  }

  .wheel-profile-frame {
    position: relative;
    padding: 0;
    background: transparent;
    cursor: pointer;
  }

  .portrait-layer {
    position: absolute;
    top: 0;
    left: 0;
    opacity: 0;
    transition: opacity 350ms ease-in-out;
    pointer-events: none;
  }

  .portrait-layer.visible {
    opacity: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    .portrait-layer { transition: none; }
  }

  .wheel-profile-frame.photo-state {
    cursor: default;
  }

  .profile-dialog {
    box-sizing: border-box;
    width: min(95vw, 95vh);
    max-width: 95vw;
    max-height: 95vh;
    padding: 16px;
    border: 1px solid #b3c0d0;
    border-radius: .5rem;
    background: white;
    box-shadow: 0 12px 32px #1e293b5f;
    overflow: visible;
  }

  .profile-dialog::backdrop {
    background: #1e293b80;
  }

  .enlarged-profile {
    display: block;
    width: 100%;
    height: auto;
    image-rendering: pixelated;
  }

  .profile-dialog-close {
    position: absolute;
    top: 1.25rem;
    right: 1.25rem;
    width: 2rem;
    height: 2rem;
    border: 0;
    border-radius: 50%;
    background: #ffffffdd;
    color: #1a1a1a;
    font-size: 1.5rem;
    line-height: 1;
    cursor: pointer;
  }
</style>
