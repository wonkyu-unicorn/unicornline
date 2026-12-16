import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  EmptyState,
  Group,
  Loader,
  LoadingOverlay,
  Progress,
  RingProgress,
  SimpleGrid,
  Skeleton,
  Stack,
  Text,
} from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconAlert, Page, Spec, StateLabel } from '../parts';

/** One message of each state, shown by the Messages buttons. */
const MESSAGES = [
  { label: 'Done', color: 'green', title: 'Saved', message: 'Order 24-1188 was saved.' },
  { label: 'Information', color: 'blue', title: 'Sent to press', message: 'Job 24-1188-1 is in prepress.' },
  {
    label: 'Warning',
    color: 'yellow',
    title: 'Warning: no proof approved',
    message: 'Job 24-1192-2 is going to press without an approved proof.',
  },
  {
    label: 'Problem',
    color: 'red',
    title: 'Error: job 24-1190-1 was not moved',
    message: 'Someone else moved it first. The board has been refreshed.',
  },
  { label: 'News', color: undefined, title: 'Board refreshed', message: '3 jobs changed since you opened it.' },
];

/** The demo's pretend upload: climbs to 100 and starts again. */
function useUpload() {
  const [value, setValue] = useState(18);
  useEffect(() => {
    const t = window.setInterval(() => setValue((v) => (v >= 100 ? 0 : Math.min(100, v + 7))), 600);
    return () => window.clearInterval(t);
  }, []);
  return value;
}

export function Feedback({ stamp }: { stamp: string }) {
  const upload = useUpload();
  const [overlay, setOverlay] = useState(false);

  return (
    <Page
      id="feedback"
      folio="07"
      title="Feedback"
      stamp={stamp}
      lead="Notices and messages are printed on a tint of their state's ink and worded in its shade: black for news, cyan for information, yellow for a warning, magenta for a problem, green when something is done. The words still say it: a problem's title starts “Error:”."
    >
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing={40} verticalSpacing={48}>
        <Spec
          title="Notices"
          api="Alert · className ink-tone-k / -c / -y / -m / -ok"
          wide
          note="On the page, above what they're about. Say what happened and what to do; never a colour alone."
        >
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
            <Alert className="ink-tone-k" title="Preflight: no problems">
              All jobs have a quantity and a deadline.
            </Alert>
            <Alert className="ink-tone-c" title="Synced 2:14 pm">
              Access data copied overnight. Changes since then are in the app only.
            </Alert>
            <Alert className="ink-tone-ok" title="Proof approved">
              Oakridge Dental approved the proof by email. Job 24-1188-1 can go to press.
            </Alert>
            <Alert className="ink-tone-y" title="Preflight: 1 warning">
              Job 24-1192-2 has no proof approved yet.
            </Alert>
            <Alert
              className="ink-tone-m"
              title="Error: the order was not saved"
              withCloseButton
              closeButtonLabel="Close message"
            >
              The server did not answer. Your changes are still here; try again.
            </Alert>
            <Alert className="ink-tone-m" title="Error: 2 jobs are late" icon={<IconAlert />}>
              With an icon, the icon replaces the dot.
            </Alert>
          </SimpleGrid>
        </Spec>

        <Spec
          title="Messages"
          api="notifications.show · color · className"
          note="For something that happened out of view: saved, sent, failed. They float, coloured by their state. Mantine's color prop sets it (green done, blue information, yellow a warning, red a problem), or a tone class."
        >
          <Group gap="sm">
            {MESSAGES.map((m) => (
              <Button
                key={m.label}
                variant="default"
                onClick={() => notifications.show({ color: m.color, title: m.title, message: m.message })}
              >
                {m.label}
              </Button>
            ))}
          </Group>
        </Spec>

        <Spec
          title="Loader"
          api="Loader type='ink'"
          note="Three dots printed one after another, then cleared, a new ink each round. Show it only after a moment; if it might take long, say what's happening."
        >
          <Group gap="xl" align="center">
            <div>
              <StateLabel>md</StateLabel>
              <Loader type="ink" />
            </div>
            <div>
              <StateLabel>sm</StateLabel>
              <Loader type="ink" size="sm" />
            </div>
            <div>
              <StateLabel>xs</StateLabel>
              <Loader type="ink" size="xs" />
            </div>
          </Group>
        </Spec>

        <Spec
          title="Progress"
          api="Progress · Progress.Root / Section"
          note="A frame filling with solid cyan. A split bar gives each part an ink and a label."
        >
          <Stack gap="lg">
            <div>
              <StateLabel>Uploading artwork · {upload}%</StateLabel>
              <Progress value={upload} size="lg" aria-label="Uploading artwork" transitionDuration={150} />
            </div>
            <div>
              <StateLabel>Jobs by stage</StateLabel>
              <Progress.Root size={22}>
                <Progress.Section value={40} color="var(--ink-k)">
                  <Progress.Label c="var(--ink-paper)">Done 40%</Progress.Label>
                </Progress.Section>
                <Progress.Section value={35} color="var(--ink-c-300)">
                  <Progress.Label c="var(--ink-c-900)">Press 35%</Progress.Label>
                </Progress.Section>
                <Progress.Section value={25} color="var(--ink-y)">
                  <Progress.Label c="var(--ink-y-900)">Prepress</Progress.Label>
                </Progress.Section>
              </Progress.Root>
            </div>
          </Stack>
        </Spec>

        <Spec title="Ring" api="RingProgress" note="One figure out of a whole, with the figure in the middle in words.">
          <Group gap="xl">
            <RingProgress
              size={120}
              thickness={10}
              roundCaps={false}
              rootColor="var(--ink-k-10)"
              sections={[{ value: 72, color: 'var(--ink-k)' }]}
              label={
                <Text ta="center" fw={700} size="sm">
                  72% paid
                </Text>
              }
            />
            <RingProgress
              size={120}
              thickness={10}
              rootColor="var(--ink-k-10)"
              sections={[
                { value: 50, color: 'var(--ink-c)' },
                { value: 20, color: 'var(--ink-m)' },
              ]}
              label={
                <Text ta="center" fw={700} size="sm">
                  20% late
                </Text>
              }
            />
          </Group>
        </Spec>

        <Spec
          title="Placeholders"
          api="Skeleton"
          note="The shape of what's loading, in flat 10% black, when the layout is known."
        >
          <Stack gap="sm">
            <Skeleton height={20} width="60%" />
            <Skeleton height={12} />
            <Skeleton height={12} width="85%" />
            <Group gap="sm" mt="xs">
              <Skeleton height={44} width={120} />
              <Skeleton height={44} width={120} />
            </Group>
          </Stack>
        </Spec>

        <Spec
          title="Covering a part"
          api="LoadingOverlay"
          note="Only over the part that's busy, never the whole screen. It keeps the layout where it was."
        >
          <Stack gap="sm">
            <Box pos="relative" p="md" style={{ border: 'var(--ink-rule-soft)' }}>
              <LoadingOverlay visible={overlay} loaderProps={{ type: 'ink' }} zIndex={2} />
              <Text fw={700}>Order 24-1188</Text>
              <Text size="sm" c="dimmed">
                3 jobs · Oakridge Dental · $1,260.00
              </Text>
            </Box>
            <Button variant="default" onClick={() => setOverlay((o) => !o)} w="fit-content">
              {overlay ? 'Done' : 'Refresh this order'}
            </Button>
          </Stack>
        </Spec>

        <Spec
          title="Empty"
          api="EmptyState"
          note="Crossed like an empty picture frame. Say why it's empty and what to do next."
        >
          <EmptyState
            title="No jobs in this stage"
            description="Jobs arrive here when the stage before them is done."
          />
        </Spec>
      </SimpleGrid>
    </Page>
  );
}
