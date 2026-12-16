import {
  Fieldset,
  FileInput,
  Group,
  Kbd,
  NativeSelect,
  NumberInput,
  PasswordInput,
  PinInput,
  SimpleGrid,
  Stack,
  Textarea,
  TextInput,
} from '@mantine/core';
import { IconSearch, Page, Spec, StateLabel } from '../parts';

export function Inputs({ stamp }: { stamp: string }) {
  return (
    <Page
      id="inputs"
      folio="03"
      title="Inputs"
      stamp={stamp}
      lead="Fields are text frames. Focused, a square marks each of the frame’s four corners. A field with something to say takes its state’s ink, frame and corners alike, and a marker on its bottom-right corner that says which: ! for an error, ? for a warning, a tick when it checks out. The message under it says the same in words."
    >
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing={40} verticalSpacing={48}>
        <Spec
          title="Text field"
          api="TextInput · label · description · error"
          wide
          note="Always a visible label above the field. Help goes in the description, under the label; a problem in the error, under the field. A warning or a check goes under the field too (inputWrapperOrder), starting “Warning:” or saying what was checked. Focus any of them to see its corners. Placeholders only show the shape of an answer."
        >
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg" verticalSpacing="lg">
            <div>
              <StateLabel>Empty</StateLabel>
              <TextInput label="Customer" placeholder="Company or contact" />
            </div>
            <div>
              <StateLabel>Filled, with help</StateLabel>
              <TextInput
                label="Job description"
                description="Printed on the job ticket"
                defaultValue="Business cards, 2 sides"
              />
            </div>
            <div>
              <StateLabel>Error</StateLabel>
              <TextInput label="PO number" defaultValue="PO-88-" error="Error: a PO number ends in digits" />
            </div>
            <div>
              <StateLabel>Warning · ink-state-warning</StateLabel>
              <TextInput
                className="ink-state-warning"
                label="Ship date"
                defaultValue="Dec 5, 2026"
                description="Warning: before the proof is approved"
                inputWrapperOrder={['label', 'input', 'description']}
              />
            </div>
            <div>
              <StateLabel>Valid · ink-state-valid</StateLabel>
              <TextInput
                className="ink-state-valid"
                label="Customer email"
                defaultValue="orders@oakridgedental.com"
                description="Checked: matches the account"
                inputWrapperOrder={['label', 'input', 'description']}
              />
            </div>
            <div>
              <StateLabel>Required</StateLabel>
              <TextInput label="Contact email" placeholder="name@company.com" withAsterisk />
            </div>
            <div>
              <StateLabel>Read only</StateLabel>
              <TextInput label="Order no." value="24-1193" readOnly />
            </div>
            <div>
              <StateLabel>Disabled</StateLabel>
              <TextInput label="Invoice no." value="Assigned when invoiced" disabled readOnly />
            </div>
          </SimpleGrid>
        </Spec>

        <Spec title="With sections" api="TextInput · leftSection · rightSection">
          <TextInput
            label="Find an order"
            placeholder="Order no., customer or PO"
            leftSection={<IconSearch size={18} />}
            rightSection={<Kbd>/</Kbd>}
            rightSectionPointerEvents="none"
          />
        </Spec>

        <Spec
          title="Numbers"
          api="NumberInput · prefix · thousandSeparator"
          note="Figures right where they line up; money takes a prefix, never a separate $ field."
        >
          <Group grow align="flex-start">
            <NumberInput label="Quantity" defaultValue={2500} thousandSeparator="," min={0} />
            <NumberInput label="Price" prefix="$" decimalScale={2} fixedDecimalScale defaultValue={0.42} min={0} />
          </Group>
        </Spec>

        <Spec title="Long text" api="Textarea · autosize">
          <Textarea
            label="Notes for the press"
            autosize
            minRows={2}
            maxRows={6}
            defaultValue="Match the PMS on the last run. Trim to bleed."
          />
        </Spec>

        <Spec title="Password" api="PasswordInput" note="The show / hide control is labelled for screen readers.">
          <PasswordInput label="New password" description="At least 12 characters" defaultValue="press-check-0412" />
        </Spec>

        <Spec
          title="Native select"
          api="NativeSelect"
          note="For a short list on a phone, or where a searchable dropdown would be too much."
        >
          <NativeSelect
            label="Paper stock"
            data={['100lb Gloss Text', '14pt C2S', '80lb Uncoated Cover', '24lb Bond']}
            defaultValue="14pt C2S"
          />
        </Spec>

        <Spec title="File" api="FileInput · clearable">
          <FileInput label="Artwork" placeholder="Choose a PDF" accept="application/pdf" clearable />
        </Spec>

        <Spec
          title="Code"
          api="PinInput"
          note="For a short code you read off something else: a one-time code, a reference."
        >
          <Stack gap={6}>
            <StateLabel>Sign-in code</StateLabel>
            <PinInput length={6} type="number" oneTimeCode aria-label="Sign-in code" />
          </Stack>
        </Spec>

        <Spec
          title="Groups of fields"
          api="Fieldset"
          wide
          note="Group fields that belong together under a legend, set into the frame's top rule."
        >
          <Fieldset legend="Ship to">
            <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
              <TextInput label="Street" defaultValue="14 Quay St." />
              <TextInput label="City" defaultValue="Harbourton" />
              <TextInput label="Postal code" defaultValue="H0H 0H0" />
            </SimpleGrid>
          </Fieldset>
        </Spec>
      </SimpleGrid>
    </Page>
  );
}
