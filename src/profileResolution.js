import { writable } from 'svelte/store';

export const resolutionMin = 20;
export const resolutionMax = 1200;
export const defaultResolution = resolutionMin + (resolutionMax - resolutionMin) * .25;
export const profileResolution = writable(defaultResolution);
export const desktopProfilePhoto = writable(false);
export const mobileQrVisible = writable(false);
