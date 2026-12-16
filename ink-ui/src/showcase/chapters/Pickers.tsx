import { useState } from 'react';
import { Autocomplete, Group, MultiSelect, Pill, Select, SimpleGrid, Stack, TagsInput } from '@mantine/core';
import { DateInput, DatePicker, DatePickerInput } from '@mantine/dates';
import { Page, Spec, StateLabel } from '../parts';

const CUSTOMERS = [
  'Fenwick & Daughters',
  'Harbour Lights Theatre',
  'Kettle Press',
  'Northgate Library',
  'Oakridge Dental',
];

export function Pickers({ stamp }: { stamp: string }) {
  const [range, setRange] = useState<[string | null, string | null]>(['2026-12-02', '2026-12-09']);

  return (
    <Page
      id="pickers"
      folio="05"
      title="Pickers"
      stamp={stamp}
      lead="Fields with a list or a calendar under them. Open, the list is joined to the field: it hangs from the field’s own bottom line, takes the field’s colour, and the corner squares and state marker move to the outside corners of the pair. The option under the pointer or the keyboard is a cyan bar."
    >
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing={40} verticalSpacing={48}>
        <Spec
          title="Select"
          api="Select · searchable · clearable"
          note="One answer from a list too long for radios. Searchable once there are more than about ten."
        >
          <Stack gap="md">
            <Select
              label="Terms"
              data={['Due on receipt', 'Net 15', 'Net 30', 'Net 60']}
              defaultValue="Net 30"
              allowDeselect={false}
            />
            <Select
              label="Customer"
              placeholder="Type to search"
              searchable
              clearable
              nothingFoundMessage="No customer by that name"
              data={[
                { group: 'Recent', items: ['Kettle Press', 'Oakridge Dental'] },
                {
                  group: 'All customers',
                  items: ['Fenwick & Daughters', 'Harbour Lights Theatre', 'Northgate Library'],
                },
              ]}
            />
          </Stack>
        </Spec>

        <Spec
          title="Several answers"
          api="MultiSelect · TagsInput"
          note="Chosen answers become framed pills inside the field; the cross on each removes it."
        >
          <Stack gap="md">
            <MultiSelect
              label="Sales reps"
              data={['Ana', 'Ben', 'Carla', 'Dev', 'Ellis', 'Fran']}
              defaultValue={['Ana', 'Dev']}
              clearable
            />
            <TagsInput
              label="Finishing"
              description="Type and press Enter"
              defaultValue={['Trim', 'Score']}
              data={['Trim', 'Score', 'Fold', 'Drill', 'Laminate']}
            />
          </Stack>
        </Spec>

        <Spec title="Suggestions" api="Autocomplete" note="Free text with suggestions: the answer may be new.">
          <Autocomplete label="Contact" placeholder="Name or email" data={CUSTOMERS} />
        </Spec>

        <Spec title="Pills" api="Pill · Pill.Group" note="A framed tag; withRemoveButton when it can be taken away.">
          <Pill.Group>
            <Pill>Rush</Pill>
            <Pill withRemoveButton>Two-sided</Pill>
            <Pill withRemoveButton>Net 30</Pill>
          </Pill.Group>
        </Spec>

        <Spec
          title="Dates"
          api="DateInput · DatePickerInput"
          note="Type a date or pick one. Today is underlined in magenta; the chosen day is solid black; a range between is a flat cyan tint."
        >
          <Stack gap="md">
            <DateInput
              label="Deadline"
              placeholder="Dec 10, 2026"
              valueFormat="MMM D, YYYY"
              defaultValue="2026-12-10"
            />
            <DatePickerInput
              type="range"
              label="Invoiced between"
              value={range}
              onChange={setRange}
              valueFormat="MMM D"
            />
          </Stack>
        </Spec>

        <Spec
          title="Calendar"
          api="DatePicker"
          note="Inline, for a screen where the date is the point (the QuickBooks export)."
        >
          <Group justify="center">
            <div>
              <StateLabel>December 2026</StateLabel>
              <DatePicker type="range" value={range} onChange={setRange} defaultDate="2026-12-01" />
            </div>
          </Group>
        </Spec>
      </SimpleGrid>
    </Page>
  );
}
