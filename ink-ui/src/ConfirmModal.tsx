// The dialog reads its last-opened words from a ref during render, on purpose (see below).
/* oxlint-disable react/refs */
import { useRef, type ReactNode } from 'react';
import { Button, Group, Modal, Stack, Text } from '@mantine/core';

/**
 * Asks before something that removes or can't be undone (remove a payment, merge accounts,
 * remove a sales rep). One look for all of them: the question as a dialog title, what happens
 * in a sentence, the action as the dialog's main (filled) button named for what it does, then a
 * light Cancel. Never the browser's own confirm box.
 *
 * While the action runs the dialog can't be closed (it would look cancelled, but the work goes
 * on). The words stay as they were while it closes, even though the caller has already let go of
 * what they were about.
 */
export function ConfirmModal(props: {
  opened: boolean;
  title: string;
  children: ReactNode;
  /** The action, named for what it does: "Remove payment", "Merge accounts". */
  confirmLabel: string;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const { opened, loading = false } = props;
  const words = useRef({ title: props.title, body: props.children, label: props.confirmLabel });
  // The words of the dialog (title, text, button) as last opened, for its exit. Read and written in render on purpose:
  // the parent re-renders this whenever they change, and a state copy would loop (new elements
  // every render).
  if (opened) words.current = { title: props.title, body: props.children, label: props.confirmLabel };
  const { title, body, label } = words.current;
  return (
    <Modal
      opened={opened}
      onClose={props.onCancel}
      title={title}
      closeOnEscape={!loading}
      closeOnClickOutside={!loading}
      withCloseButton={!loading}
    >
      <Stack gap="md">
        <Text>{body}</Text>
        <Group gap="md">
          <Button loading={loading} onClick={props.onConfirm}>
            {label}
          </Button>
          <Button variant="light" disabled={loading} onClick={props.onCancel}>
            Cancel
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}
