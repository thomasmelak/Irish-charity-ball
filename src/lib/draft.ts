import { config } from './config';

/** Draft mode highlights placeholders for the committee. Turn off with VITE_DRAFT_MODE=false. */
export const isDraft = () => config.draftMode;
