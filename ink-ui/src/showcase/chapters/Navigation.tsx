import { useState } from 'react';
import {
  Anchor,
  Breadcrumbs,
  Burger,
  Button,
  getTreeExpandedState,
  Group,
  NavLink,
  Pagination,
  SimpleGrid,
  Stack,
  Stepper,
  Tabs,
  Text,
  Tree,
  useTree,
  type TreeNodeData,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Page, Spec, StateLabel } from '../parts';

const FILES: TreeNodeData[] = [
  {
    label: '24-1188 Oakridge Dental',
    value: 'order',
    children: [
      {
        label: 'Artwork',
        value: 'artwork',
        children: [
          { label: 'cards-front.pdf', value: 'front' },
          { label: 'cards-back.pdf', value: 'back' },
        ],
      },
      { label: 'Proofs', value: 'proofs', children: [{ label: 'proof-v2.pdf', value: 'proof' }] },
    ],
  },
];

export function Navigation({ stamp }: { stamp: string }) {
  const [step, setStep] = useState(1);
  const [page, setPage] = useState(2);
  const [burger, burgerHandlers] = useDisclosure(false);
  const tree = useTree({ initialExpandedState: getTreeExpandedState(FILES, ['order', 'artwork']) });

  return (
    <Page
      id="navigation"
      folio="06"
      title="Navigation"
      stamp={stamp}
      lead="Where you are is printed black and bold, with a black rule beside or under it. Where you can go is black too, and turns cyan under the pointer."
    >
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing={40} verticalSpacing={48}>
        <Spec
          title="Links"
          api="Anchor"
          note="Black, underlined in its own text colour, so a link reads as text first. Under the pointer the words and underline turn cyan."
        >
          <Text>
            Order <Anchor href="#navigation">24-1188</Anchor> ships with{' '}
            <Anchor href="#navigation">two other jobs</Anchor> for Oakridge Dental.
          </Text>
        </Spec>

        <Spec
          title="Breadcrumbs"
          api="Breadcrumbs"
          note="Only where a page sits inside another one. The page you're on is plain text."
        >
          <Breadcrumbs separator="/">
            <Anchor href="#navigation">Customers</Anchor>
            <Anchor href="#navigation">Oakridge Dental</Anchor>
            <Text span fw={700}>
              Edit
            </Text>
          </Breadcrumbs>
        </Spec>

        <Spec
          title="Tabs"
          api="Tabs · variant default · outline · pills"
          wide
          note="Parts of one thing. The default is a layout program's panel tabs: the chosen tab framed and open to its panel."
        >
          <Stack gap="xl">
            <Tabs defaultValue="details">
              <Tabs.List>
                <Tabs.Tab value="details">Details</Tabs.Tab>
                <Tabs.Tab value="jobs">Jobs</Tabs.Tab>
                <Tabs.Tab value="payments">Payments</Tabs.Tab>
                <Tabs.Tab value="history" disabled>
                  History
                </Tabs.Tab>
              </Tabs.List>
              <Tabs.Panel value="details" pt="md">
                <Text size="sm">Ordered Nov 21 · Net 30 · Ship to 14 Quay St.</Text>
              </Tabs.Panel>
              <Tabs.Panel value="jobs" pt="md">
                <Text size="sm">3 jobs, 1 in prepress.</Text>
              </Tabs.Panel>
              <Tabs.Panel value="payments" pt="md">
                <Text size="sm">No payments yet.</Text>
              </Tabs.Panel>
            </Tabs>
            <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="xl">
              <div>
                <StateLabel>outline</StateLabel>
                <Tabs variant="outline" defaultValue="open">
                  <Tabs.List>
                    <Tabs.Tab value="open">Open</Tabs.Tab>
                    <Tabs.Tab value="shipped">Shipped</Tabs.Tab>
                    <Tabs.Tab value="all">All</Tabs.Tab>
                  </Tabs.List>
                </Tabs>
              </div>
              <div>
                <StateLabel>pills</StateLabel>
                <Tabs variant="pills" defaultValue="week">
                  <Tabs.List>
                    <Tabs.Tab value="day">Day</Tabs.Tab>
                    <Tabs.Tab value="week">Week</Tabs.Tab>
                    <Tabs.Tab value="month">Month</Tabs.Tab>
                  </Tabs.List>
                </Tabs>
              </div>
            </SimpleGrid>
          </Stack>
        </Spec>

        <Spec
          title="Nav links"
          api="NavLink"
          note="A list of places. The current one is bold with a black rule down its left edge."
        >
          <div style={{ maxWidth: 280 }}>
            <NavLink href="#navigation" label="Orders" active />
            <NavLink href="#navigation" label="Customers" description="1,284 accounts" />
            <NavLink label="Reports" defaultOpened childrenOffset={16}>
              <NavLink href="#navigation" label="QuickBooks export" />
              <NavLink href="#navigation" label="Sales by rep" />
            </NavLink>
            <NavLink href="#navigation" label="Data review" disabled />
          </div>
        </Spec>

        <Spec
          title="Pages"
          api="Pagination"
          note="Framed squares; the current page printed solid. Show where you are in words too (Showing 26–50 of 140)."
        >
          <Stack gap="sm">
            <Pagination total={6} value={page} onChange={setPage} />
            <Text size="sm" c="dimmed">
              Showing {(page - 1) * 25 + 1}–{Math.min(page * 25, 140)} of 140
            </Text>
          </Stack>
        </Spec>

        <Spec
          title="Steps"
          api="Stepper"
          wide
          note="A task done in order. Done steps are solid black with a tick; the current one has a heavy frame; the rest a light one."
        >
          <Stack gap="lg">
            <Stepper active={step} onStepClick={setStep} size="sm">
              <Stepper.Step label="Artwork" description="Uploaded" />
              <Stepper.Step label="Proof" description="Sent Dec 2" />
              <Stepper.Step label="Approval" description="Waiting" />
              <Stepper.Step label="Press" description="Booked" />
            </Stepper>
            <Group gap="sm">
              <Button variant="default" onClick={() => setStep((s) => Math.max(0, s - 1))}>
                Back
              </Button>
              <Button color="black" onClick={() => setStep((s) => Math.min(4, s + 1))}>
                Next step
              </Button>
            </Group>
          </Stack>
        </Spec>

        <Spec
          title="Tree"
          api="Tree"
          note="Files and folders, or anything nested. The selected line is highlighted yellow."
        >
          <Tree data={FILES} tree={tree} levelOffset={20} expandOnClick selectOnClick />
        </Spec>

        <Spec
          title="Menu button"
          api="Burger"
          note="Opens the menu on a narrow screen. Its label says what it will do."
        >
          <Burger opened={burger} onClick={burgerHandlers.toggle} aria-label={burger ? 'Close menu' : 'Open menu'} />
        </Spec>
      </SimpleGrid>
    </Page>
  );
}
