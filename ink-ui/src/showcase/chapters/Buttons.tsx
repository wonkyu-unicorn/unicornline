import { useState } from 'react';
import {
  ActionIcon,
  Button,
  CloseButton,
  CopyButton,
  FileButton,
  Group,
  SimpleGrid,
  Stack,
  Text,
  Toggle,
  Tooltip,
} from '@mantine/core';
import {
  IconBold,
  IconCheck,
  IconCopy,
  IconFile,
  IconItalic,
  IconPencil,
  IconPlus,
  IconPrint,
  IconTrash,
  IconUnderline,
  Page,
  Spec,
  StateLabel,
} from '../parts';

/** The colours a button can take, by Mantine colour name, and what each one is for. */
const COLOURS = [
  { color: 'blue', label: 'Information', job: 'cyan' },
  { color: 'green', label: 'Approve', job: 'green' },
  { color: 'yellow', label: 'Hold', job: 'yellow' },
  { color: 'red', label: 'Cancel order', job: 'magenta' },
];

export function Buttons({ stamp }: { stamp: string }) {
  const [saving, setSaving] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const save = () => {
    setSaving(true);
    window.setTimeout(() => setSaving(false), 2400);
  };

  return (
    <Page
      id="buttons"
      folio="02"
      title="Buttons"
      stamp={stamp}
      lead="Frames you press, cut like Paper UI's slips of card (square here): a highlight on the top edge, a faint sheen and a soft shadow. Under the pointer a button stays put; pressed (or focused from the keyboard) it is pressed into the sheet. Its colours never change."
    >
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing={40} verticalSpacing={48}>
        <Spec
          title="Button"
          api="Button · variant"
          wide
          note={
            <>
              <b>filled</b> in the default orange is the spot colour, for the one main action on a screen.{' '}
              <b>default</b> (and outline) is solid black, for every other action; <b>light</b> a flat tint;{' '}
              <b>subtle</b> a bare label for actions in a row.
            </>
          }
        >
          <Stack gap="lg">
            <Group gap="sm">
              <Button>Save order</Button>
              <Button color="black">Duplicate</Button>
              <Button variant="default">Edit order</Button>
              <Button variant="light">Add a job</Button>
              <Button variant="subtle">Undo invoice</Button>
            </Group>
            <SimpleGrid cols={{ base: 2, sm: 4 }} spacing="md">
              <div>
                <StateLabel>Loading</StateLabel>
                <Button variant="default" loading={saving} loaderProps={{ type: 'ink' }} onClick={save}>
                  Send to press
                </Button>
              </div>
              <div>
                <StateLabel>Loading, filled</StateLabel>
                <Button color="black" loading={saving} loaderProps={{ type: 'ink' }} onClick={save}>
                  Print
                </Button>
              </div>
              <div>
                <StateLabel>Disabled</StateLabel>
                <Button disabled>Mark invoiced</Button>
              </div>
              <div>
                <StateLabel>Disabled, subtle</StateLabel>
                <Button variant="subtle" disabled>
                  Remove
                </Button>
              </div>
            </SimpleGrid>
            <Text size="sm" c="dimmed">
              Click either loading button to see the loader.
            </Text>
          </Stack>
        </Spec>

        <Spec
          title="Colours"
          api="Button · ActionIcon · color · ink-tone-*"
          wide
          note="Rarely needed: colour on a button says what kind of action it is. A coloured button prints on a tint of its colour, its words and frame in the colour's own deep shade (filled on the 300 tint, light on the 100). Orange (the main action) and black keep a full fill."
        >
          <Stack gap="md">
            {(['filled', 'light'] as const).map((variant) => (
              <div key={variant}>
                <StateLabel>{variant}</StateLabel>
                <Group gap="sm">
                  {COLOURS.map((c) => (
                    <Button key={c.color} variant={variant} color={c.color}>
                      {c.label}
                    </Button>
                  ))}
                  {variant === 'filled' && (
                    <ActionIcon color="red" size="lg" aria-label="Delete">
                      <IconTrash size={18} />
                    </ActionIcon>
                  )}
                </Group>
              </div>
            ))}
          </Stack>
        </Spec>

        <Spec
          title="Sizes"
          api="Button · size xs … xl"
          note="The brand's heights: 44px for actions in a row, 52px by default, 56px for a page's submit."
        >
          <Group gap="sm" align="flex-end">
            <Button variant="default" size="xs">
              xs · 44
            </Button>
            <Button variant="default" size="md">
              md · 52
            </Button>
            <Button variant="default" size="lg">
              lg · 56
            </Button>
          </Group>
        </Spec>

        <Spec title="With a section" api="Button · leftSection · rightSection · fullWidth">
          <Stack gap="sm">
            <Group gap="sm">
              <Button variant="default" leftSection={<IconPlus />}>
                New order
              </Button>
              <Button variant="default" rightSection={<IconPrint />}>
                Job ticket
              </Button>
            </Group>
            <Button fullWidth>Record payment</Button>
          </Stack>
        </Spec>

        <Spec
          title="Icon buttons"
          api="ActionIcon · ActionIcon.Group"
          note="Only where the icon is unmistakable, and always with an aria-label and a tooltip."
        >
          <Group gap="lg">
            <Group gap="xs">
              <Tooltip label="Edit">
                <ActionIcon variant="default" size="lg" aria-label="Edit">
                  <IconPencil />
                </ActionIcon>
              </Tooltip>
              <Tooltip label="Print">
                <ActionIcon variant="default" size="lg" aria-label="Print">
                  <IconPrint />
                </ActionIcon>
              </Tooltip>
              <Tooltip label="Delete">
                <ActionIcon variant="subtle" size="lg" aria-label="Delete">
                  <IconTrash />
                </ActionIcon>
              </Tooltip>
              <ActionIcon color="black" size="lg" aria-label="Add">
                <IconPlus />
              </ActionIcon>
              <ActionIcon variant="default" size="lg" aria-label="Edit (not allowed)" disabled>
                <IconPencil />
              </ActionIcon>
            </Group>
            <ActionIcon.Group>
              <ActionIcon variant="default" size="lg" aria-label="Bold">
                <IconBold />
              </ActionIcon>
              <ActionIcon variant="default" size="lg" aria-label="Italic">
                <IconItalic />
              </ActionIcon>
              <ActionIcon variant="default" size="lg" aria-label="Underline">
                <IconUnderline />
              </ActionIcon>
            </ActionIcon.Group>
          </Group>
        </Spec>

        <Spec title="Button group" api="Button.Group" note="Related actions share their frames.">
          <Button.Group>
            <Button variant="default">Day</Button>
            <Button variant="default">Week</Button>
            <Button variant="default">Month</Button>
          </Button.Group>
        </Spec>

        <Spec
          title="Toggle"
          api="Toggle"
          note="A button that stays on: printed solid black while on. Use for a setting that applies at once."
        >
          <Group gap="xs">
            <Toggle defaultActive aria-label="Bold">
              <IconBold />
            </Toggle>
            <Toggle aria-label="Italic">
              <IconItalic />
            </Toggle>
            <Toggle autoWidth defaultActive>
              Only late jobs
            </Toggle>
            <Toggle autoWidth disabled>
              Archived
            </Toggle>
          </Group>
        </Spec>

        <Spec
          title="Copy and file buttons"
          api="CopyButton · FileButton"
          note="Say what happened in the label: Copied, the file's name."
        >
          <Group gap="sm">
            <CopyButton value="24-1188">
              {({ copied, copy }) => (
                <Button variant="default" leftSection={copied ? <IconCheck /> : <IconCopy />} onClick={copy}>
                  {copied ? 'Copied 24-1188' : 'Copy order no.'}
                </Button>
              )}
            </CopyButton>
            <FileButton onChange={setFile} accept="application/pdf,image/*">
              {(props) => (
                <Button variant="default" leftSection={<IconFile />} {...props}>
                  {file ? file.name : 'Attach artwork'}
                </Button>
              )}
            </FileButton>
          </Group>
        </Spec>

        <Spec
          title="Close button"
          api="CloseButton"
          note="A bare cross, cyan-framed under the pointer. Always labelled."
        >
          <Group gap="sm">
            <CloseButton aria-label="Close message" />
            <CloseButton aria-label="Close panel" size="lg" />
          </Group>
        </Spec>
      </SimpleGrid>
    </Page>
  );
}
