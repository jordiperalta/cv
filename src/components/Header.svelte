<script>
  import { personalData } from '../../data/personal.js';
  import { commonLabels } from '../../data/common.js';
  import { _ } from 'svelte-i18n';
  import QRcode from './QRcode.svelte'
  import Modal from './Modal.svelte';
  import Wheel from './Wheel.svelte';
  import { onMount } from 'svelte';
  import { defaultResolution, mobileQrVisible, profileResolution } from '../profileResolution.js';

  let qrDialogOpen = false;
  let headerState = 'profile';
  let mobile = false;
  $: $mobileQrVisible = mobile && (headerState === 'qr' || headerState === 'faded');

  onMount(() => {
    const query = window.matchMedia('(max-width: 600px)');
    const update = () => (mobile = query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  });

  function revealOnClick(node) {
    const reveal = (event) => {
      if (event.target.closest('dialog, .qr-screen-link') || (headerState === 'profile' && event.target.closest('.wheel-profile-frame'))) return;
      if (mobile) {
        if (headerState === 'faded') $profileResolution = defaultResolution;
        headerState = headerState === 'profile' ? 'faded' : headerState === 'faded' ? 'qr' : headerState === 'qr' ? 'photo' : 'profile';
      }
    };
    node.addEventListener('click', reveal);
    return { destroy: () => {
      node.removeEventListener('click', reveal);
    } };
  }

  function openQrModal(event) {
    event.preventDefault();
    event.stopPropagation();
    qrDialogOpen = true;
  }
</script>

<div class="header" use:revealOnClick>
  <div>
      <p>{personalData.firstName}<br />{personalData.lastName}</p>
  </div>
  <div class="qr-code" class:qr-revealed={headerState === 'qr'} class:profile-hidden={headerState === 'qr' || headerState === 'faded'}>
    {#if personalData.website}
      <a class="qr-screen-link" href={`https://${personalData.website}`} target="_blank" rel="noopener noreferrer" tabindex={mobile && headerState !== 'qr' ? -1 : undefined} onclick={openQrModal}>
        <QRcode/>
      </a>
      <a class="qr-print-link" href={`https://${personalData.website}`} target="_blank" rel="noopener noreferrer">
        <QRcode/>
      </a>
    {:else}
      <QRcode/>
    {/if}
    <div class="mobile-profile" inert={headerState === 'qr' || headerState === 'faded'}>
      <Wheel mobile={true} photo={headerState === 'photo'} />
    </div>
  </div>
</div>

<Modal bind:open={qrDialogOpen}>
  <div class="qr-modal-code">
    <QRcode />
  </div>
  <p>
    {$_(commonLabels.scanQrCode)} <b>{$_(commonLabels.qrCode)}</b> {$_(commonLabels.orClick)}
    <b><a href={`https://${personalData.website}`} target="_blank" rel="noopener noreferrer">{$_(commonLabels.link)}</a></b>
    {$_(commonLabels.openNewWindow)}.
  </p>
</Modal>

<style>
  .header {
    flex: 0 0 12.5%;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    color: #ffffff;
    background-image: linear-gradient(125deg, #485e88 0%, #485e88 7.5%, #6e7fa1 20%,#ffffff 45%);
  }

  .header p {
    margin: 0;
    padding: .5rem .75rem;
    line-height: 1.125;
    font-size: 3.25rem;
    font-weight: 300;
  }

  .header .qr-code {
    --qr-background: #ffffff3f;
    padding: 10px 10px 0;
  }

  .qr-print-link {
    display: none;
  }

  .mobile-profile {
    display: none;
  }

  .qr-code :global(svg rect) {
    fill: var(--qr-background);
  }

  :global(.modal-content) p {
    font-size: 1rem;
    font-weight: 350;
    text-align: center;
  }

  .qr-modal-code {
    --qr-modal-size: 300px;
    margin: 0 auto;
    height: var(--qr-modal-size);
    width: var(--qr-modal-size);
  }

  .qr-modal-code :global(svg) {
    margin: 0 auto;
    height: var(--qr-modal-size);
    width: var(--qr-modal-size);
  }

  @media screen and (max-width: 600px) {
    .header {
      background-image: linear-gradient(115deg, #485e88 0%, #485e88 35%, #6e7fa1 47.5%,#ffffff 80%);
    }

    .header > div:first-child {
      width: 100%;
    }

    .header .qr-code {
      --qr-background: #ffffff0a;
      position: relative;
      padding: 6px 4px 2px;
    }

    .qr-code .qr-screen-link {
      opacity: .05;
      filter: blur(1px);
      transition: opacity 350ms ease-in-out, filter 350ms ease-in-out;
      pointer-events: none;
      user-select: none;
    }

    .qr-code.qr-revealed .qr-screen-link {
      opacity: .85;
      filter: none;
      pointer-events: auto;
      user-select: auto;
    }

    .mobile-profile {
      display: block;
      position: absolute;
      inset: 6px 4px 2px;
      transition: opacity 350ms ease-in-out;
    }

    .profile-hidden .mobile-profile {
      opacity: 0;
      pointer-events: none;
    }
  }

  @media print {
    .qr-screen-link {
      display: none;
    }

    .qr-print-link {
      display: inline-block;
    }
  }
</style>
