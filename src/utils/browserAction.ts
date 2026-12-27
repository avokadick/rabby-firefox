import browser from 'webextension-polyfill';

type ActionApi = {
  openPopup?: () => Promise<void>;
  getUserSettings?: () => Promise<{ isOnToolbar?: boolean }>;
};

export function getBrowserActionApi(): ActionApi | undefined {
  return (browser.action ?? browser.browserAction) as ActionApi | undefined;
}

export function canOpenActionPopup(): boolean {
  return typeof getBrowserActionApi()?.openPopup === 'function';
}

export async function openActionPopup(): Promise<void> {
  const actionApi = getBrowserActionApi();
  if (typeof actionApi?.openPopup !== 'function') {
    throw new Error('Action openPopup API is not available');
  }
  await actionApi.openPopup();
}
