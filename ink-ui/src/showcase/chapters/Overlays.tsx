import {
  Button,
  Drawer,
  Group,
  HoverCard,
  Menu,
  Modal,
  NumberInput,
  Popover,
  Select,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
  Tooltip,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconCopy, IconPencil, IconPrint, IconTrash, Page, Spec, StatusMark } from '../parts';

export function Overlays({ stamp }: { stamp: string }) {
  const [modalOpened, modal] = useDisclosure(false);
  const [drawerOpened, drawer] = useDisclosure(false);

  return (
    <Page
      id="overlays"
      folio="08"
      title="Overlays"
      stamp={stamp}
      lead="Things that float are framed in black and cast a hard printed shadow, 4px down and right, never a blur. A menu or popover opened from a button hangs from the button’s own frame line, so the two share one rule. A hover card is only a preview, so it floats clear. The page behind a dialog dims with flat black."
    >
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing={40} verticalSpacing={48}>
        <Spec
          title="Menu"
          api="Menu · Menu.Item · leftSection · rightSection"
          note="A short list of actions on one thing. The one under the pointer is a cyan bar; one that deletes is magenta."
        >
          <Menu position="bottom-start" width={240}>
            <Menu.Target>
              <Button variant="default">More actions</Button>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Label>Order 24-1188</Menu.Label>
              <Menu.Item leftSection={<IconPencil size={16} />}>Edit order</Menu.Item>
              <Menu.Item leftSection={<IconCopy size={16} />}>Duplicate</Menu.Item>
              <Menu.Item leftSection={<IconPrint size={16} />} rightSection="Ctrl P">
                Print job ticket
              </Menu.Item>
              <Menu.Item disabled>Mark invoiced</Menu.Item>
              <Menu.Divider />
              <Menu.Item className="ink-tone-m" leftSection={<IconTrash size={16} />}>
                Cancel order
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </Spec>

        <Spec
          title="Tooltip"
          api="Tooltip"
          note="A black slug of mono type, for a name or a shortcut. Never for something the user must read to carry on."
        >
          <Group gap="sm">
            <Tooltip label="Ctrl + P">
              <Button variant="default">Print</Button>
            </Tooltip>
            <Tooltip label="Opens in a new tab" position="bottom">
              <Button variant="subtle">Proof link</Button>
            </Tooltip>
          </Group>
        </Spec>

        <Spec
          title="Popover"
          api="Popover"
          note="A small panel tied to a control, for a little more to read or a quick edit."
        >
          <Popover position="bottom-start" width={300}>
            <Popover.Target>
              <Button variant="default">Proof notes</Button>
            </Popover.Target>
            <Popover.Dropdown>
              <Stack gap="xs">
                <Text fw={700} size="sm">
                  From the customer, Dec 2
                </Text>
                <Text size="sm">Logo 10% larger on the back. Keep the blue as on the last run.</Text>
              </Stack>
            </Popover.Dropdown>
          </Popover>
        </Spec>

        <Spec
          title="Hover card"
          api="HoverCard"
          note="A preview of what a link leads to, for pointers only. The link still works on its own."
        >
          <Text>
            Customer:{' '}
            <HoverCard width={280} position="bottom-start" openDelay={200}>
              <HoverCard.Target>
                <Text
                  span
                  fw={700}
                  style={{ textDecoration: 'underline 2px var(--ink-c)', textUnderlineOffset: 4, cursor: 'pointer' }}
                >
                  Oakridge Dental
                </Text>
              </HoverCard.Target>
              <HoverCard.Dropdown>
                <Stack gap={6}>
                  <Text fw={700}>Oakridge Dental</Text>
                  <Text size="sm" c="dimmed">
                    41 orders · last Dec 2 · Net 30
                  </Text>
                  <StatusMark status="shipped" />
                </Stack>
              </HoverCard.Dropdown>
            </HoverCard>
          </Text>
        </Spec>

        <Spec
          title="Dialog"
          api="Modal"
          note="Stops everything for one task. A dialog is its own screen: it gets its own one spot-colour button."
        >
          <Button color="black" onClick={modal.open}>
            Record payment
          </Button>
        </Spec>

        <Spec
          title="Side panel"
          api="Drawer"
          note="Work on one thing without leaving the list. A sheet along the screen's edge: framed, no shadow."
        >
          <Button variant="default" onClick={drawer.open}>
            Open order 24-1188
          </Button>
        </Spec>
      </SimpleGrid>

      <Modal
        opened={modalOpened}
        onClose={modal.close}
        title="Record payment"
        closeButtonProps={{ 'aria-label': 'Close' }}
      >
        <Stack gap="md">
          <Group grow align="flex-start">
            <NumberInput
              label="Amount"
              prefix="$"
              decimalScale={2}
              fixedDecimalScale
              defaultValue={1260}
              data-autofocus
            />
            <Select
              label="Method"
              data={['Cheque', 'Card', 'E-transfer']}
              defaultValue="Cheque"
              allowDeselect={false}
            />
          </Group>
          <TextInput label="Reference" placeholder="Cheque no. or transaction ID" />
          <Group justify="flex-end" gap="sm" mt="sm">
            <Button variant="light" onClick={modal.close}>
              Cancel
            </Button>
            <Button onClick={modal.close}>Record payment</Button>
          </Group>
        </Stack>
      </Modal>

      <Drawer
        opened={drawerOpened}
        onClose={drawer.close}
        title="Order 24-1188"
        position="right"
        size="lg"
        closeButtonProps={{ 'aria-label': 'Close order' }}
      >
        <Stack gap="md">
          <Group justify="space-between">
            <Text fw={700} size="lg">
              Oakridge Dental
            </Text>
            <StatusMark status="shipped" />
          </Group>
          <Text c="dimmed">3 jobs · Due Dec 2 · Net 30</Text>
          <Group gap="sm">
            <Button>Mark invoiced</Button>
            <Button variant="default">Edit order</Button>
          </Group>
        </Stack>
      </Drawer>
    </Page>
  );
}
