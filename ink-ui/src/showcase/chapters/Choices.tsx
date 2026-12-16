import { useState } from 'react';
import {
  Checkbox,
  Chip,
  Group,
  Radio,
  RangeSlider,
  Rating,
  SegmentedControl,
  SimpleGrid,
  Slider,
  Stack,
  Switch,
  Text,
} from '@mantine/core';
import { Page, Spec, StateLabel } from '../parts';

export function Choices({ stamp }: { stamp: string }) {
  const [view, setView] = useState('list');
  const [stages, setStages] = useState<string[]>(['prepress', 'press']);

  return (
    <Page
      id="choices"
      folio="04"
      title="Choices"
      stamp={stamp}
      lead="Ticking a box stamps black ink onto it, the tick on the stamp’s face, the same stamp as Paper UI’s; unticking lifts it off. A switch that is on fills cyan. The chosen option is solid black."
    >
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing={40} verticalSpacing={48}>
        <Spec
          title="Checkbox"
          api="Checkbox · Checkbox.Group"
          note="For things that are independently on or off, or picking several from a short list."
        >
          <Stack gap="lg">
            <Stack gap="sm">
              <Checkbox label="Tax exempt" defaultChecked />
              <Checkbox label="Rush job" description="Moves it to the front of the press queue" />
              <Checkbox label="Some jobs approved" indeterminate readOnly />
              <Checkbox label="Proof approved" disabled />
              <Checkbox label="I've checked the bleed" error="Error: tick this before sending to press" />
            </Stack>
            <Checkbox.Group label="Send copies to" defaultValue={['billing']}>
              <Group gap="lg" mt="xs">
                <Checkbox value="billing" label="Billing" />
                <Checkbox value="ordering" label="Ordering" />
                <Checkbox value="shipping" label="Shipping" />
              </Group>
            </Checkbox.Group>
          </Stack>
        </Spec>

        <Spec title="Radio" api="Radio.Group · Radio" note="One answer from two to five; more than that, a Select.">
          <Stack gap="lg">
            <Radio.Group label="Ship by" defaultValue="courier">
              <Stack gap="sm" mt="xs">
                <Radio value="pickup" label="Pickup" description="Customer collects from the counter" />
                <Radio value="courier" label="Courier" />
                <Radio value="freight" label="Freight" disabled />
              </Stack>
            </Radio.Group>
          </Stack>
        </Spec>

        <Spec
          title="Card choices"
          api="Checkbox.Card · Radio.Card"
          note="When each choice needs a sentence. The whole frame is the target; picked, its frame doubles."
        >
          <Radio.Group defaultValue="net30" label="Terms">
            <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="sm" mt="xs">
              {[
                { value: 'receipt', label: 'Due on receipt', note: 'New and walk-in customers' },
                { value: 'net30', label: 'Net 30', note: 'Accounts in good standing' },
              ].map((t) => (
                <Radio.Card key={t.value} value={t.value} p="md">
                  <Group wrap="nowrap" align="flex-start" gap="sm">
                    <Radio.Indicator />
                    <div>
                      <Text fw={700}>{t.label}</Text>
                      <Text size="sm" c="dimmed">
                        {t.note}
                      </Text>
                    </div>
                  </Group>
                </Radio.Card>
              ))}
            </SimpleGrid>
          </Radio.Group>
        </Spec>

        <Spec
          title="Switch"
          api="Switch"
          note="For a setting that takes effect at once. Off is a black block in an empty frame; on, the frame fills cyan."
        >
          <Stack gap="sm">
            <Switch label="Email the customer when it ships" defaultChecked />
            <Switch label="Show voided jobs" />
            <Switch label="Two-sided" onLabel="ON" offLabel="OFF" size="lg" defaultChecked />
            <Switch label="Archived (admins only)" disabled />
          </Stack>
        </Spec>

        <Spec
          title="Chips"
          api="Chip · Chip.Group"
          note="Filters you turn on and off above a list. Chosen chips are printed solid black."
        >
          <Chip.Group multiple value={stages} onChange={setStages}>
            <Group gap="xs">
              <Chip value="prepress">Prepress</Chip>
              <Chip value="press">Press</Chip>
              <Chip value="finishing">Finishing</Chip>
              <Chip value="shipped">Shipped</Chip>
              <Chip value="void" disabled>
                Void
              </Chip>
            </Group>
          </Chip.Group>
        </Spec>

        <Spec
          title="Segmented control"
          api="SegmentedControl"
          note="Switching between views of the same thing. Two to four options, all short."
        >
          <Stack gap="md">
            <SegmentedControl
              value={view}
              onChange={setView}
              data={[
                { value: 'list', label: 'List' },
                { value: 'board', label: 'Board' },
                { value: 'calendar', label: 'Calendar' },
              ]}
            />
            <SegmentedControl
              fullWidth
              data={[
                { value: 'all', label: 'All' },
                { value: 'open', label: 'Open' },
                { value: 'shipped', label: 'Shipped' },
                { value: 'void', label: 'Void', disabled: true },
              ]}
              defaultValue="open"
            />
          </Stack>
        </Spec>

        <Spec
          title="Slider"
          api="Slider · RangeSlider"
          note="A rough value where the exact figure matters less. Always say the value in the label."
        >
          <Stack gap={36}>
            <div>
              <StateLabel>Ink coverage</StateLabel>
              <Slider
                defaultValue={60}
                label={(v) => `${v}%`}
                marks={[
                  { value: 0, label: '0%' },
                  { value: 50, label: '50%' },
                  { value: 100, label: '100%' },
                ]}
                aria-label="Ink coverage"
              />
            </div>
            <div>
              <StateLabel>Quantity between</StateLabel>
              <RangeSlider
                min={0}
                max={10000}
                step={250}
                defaultValue={[1000, 5000]}
                label={(v) => v.toLocaleString()}
              />
            </div>
          </Stack>
        </Spec>

        <Spec title="Rating" api="Rating" note="A score you give or read. Black, never a colour.">
          <Group gap="xl">
            <div>
              <StateLabel>Proof quality</StateLabel>
              <Rating defaultValue={4} aria-label="Proof quality" />
            </div>
            <div>
              <StateLabel>Read only</StateLabel>
              <Rating value={3.5} fractions={2} readOnly aria-label="Average, 3.5 out of 5" />
            </div>
          </Group>
        </Spec>
      </SimpleGrid>
    </Page>
  );
}
