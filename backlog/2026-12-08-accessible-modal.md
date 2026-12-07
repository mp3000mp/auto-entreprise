# Accessible modal

**Status**: ready · **Created**: 2026-12-08

## Problem
`BootstrapModal` (and so `Mp3000FormModal` and `Mp3000ConfirmModal`) is not announced as a dialog:
no `role="dialog"`, no `aria-modal`, no `aria-labelledby`, so a screen reader neither names it by
its title nor knows the page behind is inert. Its close cross is a `font-awesome-icon` with a click
handler only: it cannot be reached or used from the keyboard (Escape still closes the modal).

## Proposal
In `frontend/src/components/BootstrapModal.vue`: `role="dialog"` and `aria-modal="true"` on the
dialog, `aria-labelledby` pointing at the header (an id from `useId()`), and the cross as a
`<button type="button" class="btn-close" aria-label="Fermer">` (Bootstrap's own close button).
Moving focus into the modal on open and back on close is a further step, only if needed.

## Impact
`BootstrapModal.vue` and its test and story; every modal of the app benefits. The cross changes
look (Bootstrap's close icon instead of FontAwesome's `xmark`): check it with the user.
