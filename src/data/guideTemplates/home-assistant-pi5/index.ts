import type { GuideTemplate } from '../types';
import { homeAssistantPi5Fr } from './fr';

/** Gabarit FR pour /domotique/home-assistant-raspberry-pi-5-installation/ */
export const homeAssistantPi5Guides = {
	fr: homeAssistantPi5Fr,
} satisfies Record<string, GuideTemplate>;