import {
  Accordion,
  Avatar,
  Badge,
  Button,
  Card,
  ColorSwatch,
  DataList,
  Group,
  Indicator,
  Kbd,
  NumberFormatter,
  Paper,
  SimpleGrid,
  Spoiler,
  Stack,
  Text,
  ThemeIcon,
  Timeline,
} from '@mantine/core';
import { IconAlert, IconCheck, IconPrint, Page, Spec, StateLabel, StatusMark } from '../parts';
import type { Status } from '../data';

export function DataDisplay({ stamp }: { stamp: string }) {
  return (
    <Page
      id="data-display"
      folio="09"
      title="Data display"
      stamp={stamp}
      lead="Printed things: figures, tags and records. Frames hold what belongs together; colour only where it means something, and always with a word."
    >
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing={40} verticalSpacing={48}>
        <Spec
          title="Order status"
          api="Badge · ink-status · data-status"
          note="A badge in the status's colour with its word on it. A quote is only a frame; open is yellow (work in hand); shipped cyan; invoiced black; late magenta, always saying Late."
        >
          <Group gap="sm">
            {(['quote', 'open', 'shipped', 'invoiced', 'late'] as Status[]).map((s) => (
              <StatusMark key={s} status={s} />
            ))}
          </Group>
        </Spec>

        <Spec
          title="Badges"
          api="Badge · variant · color · ink-tone-*"
          note="Facts about an account. A framed tag; filled for the one that matters most. A coloured badge prints on a tint of its colour, worded and framed in its shade; a dot badge's dot is the full ink."
        >
          <Stack gap="sm">
            <Group gap="xs">
              <Badge>Wholesale</Badge>
              <Badge>Tax exempt</Badge>
              <Badge variant="filled">On hold</Badge>
            </Group>
            <Group gap="xs">
              <Badge variant="dot" className="ink-tone-c">
                Online
              </Badge>
              <Badge variant="dot" className="ink-tone-m">
                Credit hold
              </Badge>
              <Badge variant="light" className="ink-tone-y">
                New
              </Badge>
              <Badge variant="light">Archived</Badge>
            </Group>
            <Group gap="xs">
              <Badge variant="filled" color="green">
                Paid
              </Badge>
              <Badge variant="filled" color="red">
                Overdue
              </Badge>
              <Badge variant="outline" color="blue">
                Online
              </Badge>
              <Badge variant="light" color="green">
                Net 30
              </Badge>
            </Group>
          </Stack>
        </Spec>

        <Spec
          title="Card"
          api="Card · Card.Section · Paper"
          note="A container that holds one thing: an order, a customer, a job. A soft frame registered at its corners; no shadow, since it doesn't float."
        >
          <Card padding="lg" maw={360}>
            <Card.Section withBorder inheritPadding py="sm">
              <Group justify="space-between">
                <Text fw={700}>24-1188</Text>
                <StatusMark status="shipped" />
              </Group>
            </Card.Section>
            <Stack gap={4} mt="md">
              <Text fw={600}>Oakridge Dental</Text>
              <Text size="sm" c="dimmed">
                Business cards · 2,500 · Due Dec 2
              </Text>
            </Stack>
            <Group justify="space-between" mt="md">
              <Text fw={700} style={{ fontVariantNumeric: 'tabular-nums' }}>
                <NumberFormatter value={1260} prefix="$" thousandSeparator decimalScale={2} fixedDecimalScale />
              </Text>
              <Button variant="default" size="xs">
                Open
              </Button>
            </Group>
          </Card>
        </Spec>

        <Spec
          title="Facts"
          api="DataList"
          note="Label and value pairs: the order panel's dates, PO, contact and terms."
        >
          <DataList>
            <DataList.Item>
              <DataList.ItemLabel>Ordered</DataList.ItemLabel>
              <DataList.ItemValue>Nov 21, 2026</DataList.ItemValue>
            </DataList.Item>
            <DataList.Item>
              <DataList.ItemLabel>PO</DataList.ItemLabel>
              <DataList.ItemValue>88-4410</DataList.ItemValue>
            </DataList.Item>
            <DataList.Item>
              <DataList.ItemLabel>Terms</DataList.ItemLabel>
              <DataList.ItemValue>Net 30</DataList.ItemValue>
            </DataList.Item>
            <DataList.Item>
              <DataList.ItemLabel>Balance</DataList.ItemLabel>
              <DataList.ItemValue>
                <b>$1,260.00</b>
              </DataList.ItemValue>
            </DataList.Item>
          </DataList>
        </Spec>

        <Spec
          title="Sections that open"
          api="Accordion"
          note="Long detail most people don't need. The open section's title is bold."
        >
          <Accordion defaultValue="addresses">
            <Accordion.Item value="addresses">
              <Accordion.Control>Addresses</Accordion.Control>
              <Accordion.Panel>Bill to 9 Harbour Rd. · Ship to 14 Quay St.</Accordion.Panel>
            </Accordion.Item>
            <Accordion.Item value="notes">
              <Accordion.Control>Notes for the press</Accordion.Control>
              <Accordion.Panel>Match the PMS on the last run. Trim to bleed.</Accordion.Panel>
            </Accordion.Item>
            <Accordion.Item value="history">
              <Accordion.Control>History</Accordion.Control>
              <Accordion.Panel>Created Nov 21 by Ana. Proof sent Dec 2.</Accordion.Panel>
            </Accordion.Item>
          </Accordion>
        </Spec>

        <Spec
          title="Timeline"
          api="Timeline"
          note="What has happened to one thing, oldest first. Done steps are solid; to come are a light frame."
        >
          <Timeline active={2} bulletSize={22} lineWidth={1}>
            <Timeline.Item bullet={<IconCheck size={14} />} title="Ordered">
              <Text size="sm" c="dimmed">
                Nov 21 · Ana
              </Text>
            </Timeline.Item>
            <Timeline.Item bullet={<IconCheck size={14} />} title="Proof approved">
              <Text size="sm" c="dimmed">
                Dec 2 · by email
              </Text>
            </Timeline.Item>
            <Timeline.Item bullet={<IconPrint size={14} />} title="On press">
              <Text size="sm" c="dimmed">
                Dec 3 · Press 2
              </Text>
            </Timeline.Item>
            <Timeline.Item title="Shipped">
              <Text size="sm" c="dimmed">
                Due Dec 6
              </Text>
            </Timeline.Item>
          </Timeline>
        </Spec>

        <Spec
          title="People"
          api="Avatar · Avatar.Group · Indicator"
          note="Square frames with initials in mono. An indicator counts something new."
        >
          <Group gap="xl" align="center">
            <Avatar.Group>
              <Avatar name="Ana Ruiz" color="initials" />
              <Avatar name="Dev Patel" color="initials" />
              <Avatar name="Ellis Moe" color="initials" />
              <Avatar>+3</Avatar>
            </Avatar.Group>
            <Indicator label="2" size={18} offset={4}>
              <Avatar name="Carla Ng" color="initials" />
            </Indicator>
            <Indicator processing size={10} offset={4}>
              <Avatar name="Ben Lo" color="initials" />
            </Indicator>
          </Group>
        </Spec>

        <Spec
          title="Icons in a frame"
          api="ThemeIcon · className ink-tone-*"
          note="An icon that labels a row or a notice. Framed; filled in the ink of its kind."
        >
          <Group gap="sm">
            <ThemeIcon variant="default" size="lg">
              <IconPrint size={18} />
            </ThemeIcon>
            <ThemeIcon variant="filled" size="lg">
              <IconCheck size={18} />
            </ThemeIcon>
            <ThemeIcon variant="filled" size="lg" className="ink-tone-c">
              <IconPrint size={18} />
            </ThemeIcon>
            <ThemeIcon variant="filled" size="lg" className="ink-tone-m">
              <IconAlert size={18} />
            </ThemeIcon>
          </Group>
        </Spec>

        <Spec title="Keys and swatches" api="Kbd · ColorSwatch">
          <Stack gap="md">
            <Text size="sm">
              Press <Kbd>/</Kbd> to find an order, <Kbd>N</Kbd> for a new one, <Kbd>Esc</Kbd> to close a panel.
            </Text>
            <Group gap="xs">
              {['var(--ink-c)', 'var(--ink-m)', 'var(--ink-y)', 'var(--ink-k)', 'var(--ink-spot)'].map((c) => (
                <ColorSwatch key={c} color={c} size={28} />
              ))}
            </Group>
          </Stack>
        </Spec>

        <Spec title="Show more" api="Spoiler" note="Cut a long note short; the rest is one click away.">
          <Spoiler maxHeight={48} showLabel="Show more" hideLabel="Show less">
            <Text size="sm">
              Customer supplied artwork as RGB; converted to CMYK with the house profile. The blue in the logo shifted,
              so it's printed as a spot colour on the front. Back is process only. Proof sent Dec 2 and approved by
              email the same day. Trim to bleed, 3mm all round.
            </Text>
          </Spoiler>
        </Spec>

        <Spec title="A plain frame" api="Paper · withBorder" wide>
          <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
            <Paper withBorder p="md">
              <StateLabel>Total</StateLabel>
              <Text size="xl" style={{ fontVariantNumeric: 'tabular-nums' }}>
                $1,260.00
              </Text>
            </Paper>
            <Paper withBorder p="md">
              <StateLabel>Paid</StateLabel>
              <Text size="xl" style={{ fontVariantNumeric: 'tabular-nums' }}>
                $0.00
              </Text>
            </Paper>
            <Paper withBorder p="md">
              <StateLabel>Balance</StateLabel>
              <Text size="xl" fw={700} style={{ fontVariantNumeric: 'tabular-nums' }}>
                $1,260.00
              </Text>
            </Paper>
          </SimpleGrid>
        </Spec>
      </SimpleGrid>
    </Page>
  );
}
