import { useState } from 'react';
import {
  Blockquote,
  Code,
  Divider,
  Group,
  Highlight,
  List,
  Mark,
  Pagination,
  SimpleGrid,
  Stack,
  Table,
  Text,
  Title,
} from '@mantine/core';
import { money, ORDERS } from '../data';
import { Page, Spec, StatusMark } from '../parts';

export function Typography({ stamp }: { stamp: string }) {
  const [selected, setSelected] = useState<string | null>('24-1188');
  const [page, setPage] = useState(1);

  return (
    <Page
      id="typography"
      folio="10"
      title="Type and tables"
      stamp={stamp}
      lead="Archivo for reading, condensed for page titles, mono for anything a machine would print. Tables are hairlines; their column titles are set in mono capitals."
    >
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing={40} verticalSpacing={48}>
        <Spec
          title="Headings"
          api="Title order 1 … 4"
          note="One page title, condensed; everything below it in plain Archivo."
        >
          <Stack gap="sm">
            <Title order={1}>Job board</Title>
            <Title order={2} size="h3">
              Order details
            </Title>
            <Title order={3} size="h4">
              Jobs
            </Title>
          </Stack>
        </Spec>

        <Spec
          title="Text"
          api="Text · c='dimmed' · fw"
          note="16px for reading. Secondary text a step lighter; nothing smaller than 13px."
        >
          <Stack gap="xs">
            <Text>Ship to 14 Quay St. by courier, before noon.</Text>
            <Text size="sm" c="dimmed">
              Added by Ana on Nov 21
            </Text>
            <Text fw={700}>$1,260.00 still owed</Text>
          </Stack>
        </Spec>

        <Spec
          title="Highlighting"
          api="Mark · Highlight"
          note="A yellow highlighter stroke, for the words that matched a search or need a second look."
        >
          <Stack gap="xs">
            <Text>
              Proof <Mark>approved by email</Mark> on Dec 2.
            </Text>
            <Highlight highlight={['oakridge']}>Orders for Oakridge Dental this year</Highlight>
          </Stack>
        </Spec>

        <Spec title="Code" api="Code · block" note="Codes, numbers people copy, and file names.">
          <Stack gap="sm">
            <Text>
              Job <Code>24-1188-2</Code> uses <Code>cards-back.pdf</Code>.
            </Text>
            <Code block>{`Stock   14pt C2S\nInk     4/4 CMYK\nTrim    3.5 × 2 in, bleed 0.125`}</Code>
          </Stack>
        </Spec>

        <Spec title="Lists" api="List · List.Item">
          <List>
            <List.Item>Artwork in CMYK, PDF/X-4</List.Item>
            <List.Item>Bleed 0.125 in on every side</List.Item>
            <List.Item>Fonts outlined or embedded</List.Item>
          </List>
        </Spec>

        <Spec title="Quote" api="Blockquote · cite">
          <Blockquote cite="— Oakridge Dental, by email">Looks great. Please go ahead with 2,500.</Blockquote>
        </Spec>

        <Spec title="Divider" api="Divider · label" wide>
          <Stack gap="lg">
            <Divider />
            <Divider label="Jobs" labelPosition="left" />
          </Stack>
        </Spec>

        <Spec
          title="Table"
          api="Table · ScrollContainer · ink-rows-clickable"
          wide
          note="Hairlines between rows, a black rule under the column titles. A row under the pointer gets a cyan edge; a selected row is highlighted yellow. Figures right-aligned and tabular."
        >
          <Stack gap="md">
            <Table.ScrollContainer minWidth={640}>
              <Table className="ink-rows-clickable" verticalSpacing="sm">
                <Table.Caption>Click a row to select it.</Table.Caption>
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>Order</Table.Th>
                    <Table.Th>Customer</Table.Th>
                    <Table.Th>Status</Table.Th>
                    <Table.Th>Due</Table.Th>
                    <Table.Th style={{ textAlign: 'right' }}>Total</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {ORDERS.map((o) => (
                    <Table.Tr
                      key={o.no}
                      data-selected={selected === o.no || undefined}
                      aria-selected={selected === o.no}
                      tabIndex={0}
                      onClick={() => setSelected(o.no)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelected(o.no);
                        }
                      }}
                    >
                      <Table.Td fw={700}>{o.no}</Table.Td>
                      <Table.Td>{o.customer}</Table.Td>
                      <Table.Td>
                        <StatusMark status={o.status} />
                      </Table.Td>
                      <Table.Td>
                        {o.status === 'late' ? (
                          <Text span c="var(--ink-m-text)">
                            Late, due {o.due}
                          </Text>
                        ) : (
                          o.due
                        )}
                      </Table.Td>
                      <Table.Td style={{ textAlign: 'right' }}>{money(o.total)}</Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Table.ScrollContainer>
            <Group justify="space-between">
              <Text size="sm" c="dimmed">
                Showing 1–5 of 140
              </Text>
              <Pagination total={28} value={page} onChange={setPage} size="sm" siblings={1} />
            </Group>
          </Stack>
        </Spec>
      </SimpleGrid>
    </Page>
  );
}
