"use client";

import { saveService } from "@/app/admin/catalog-actions";
import { adminLabelClass, FieldNote } from "@/components/admin/AdminUI";
import { ServiceArt } from "@/components/catalog/ServiceArt";
import { ART } from "@/lib/catalog/art";
import type { ServiceInput } from "@/lib/catalog/input";
import { EntryFrame } from "./EntryFrame";
import { Choice, Field, useEntryForm } from "./form-parts";

export const SERVICES_LIST = { href: "/admin/services", label: "Back to services" };

export function ServiceForm({ id, slug, initial }: { id: string; slug: string | null; initial: ServiceInput }) {
  const { form, change, ...state } = useEntryForm({ initial, list: SERVICES_LIST.href, save: (data) => saveService(id, data) });
  return (
    <EntryFrame
      heading={slug ? `Edit ${initial.name}` : "New service"}
      list={SERVICES_LIST}
      publicPath={slug && initial.status !== "hidden" ? `/services/${slug}` : null}
      dirty={state.dirty}
      saving={state.saving}
      error={state.error}
      onSubmit={state.submit}
      onLeave={state.leave}
      side={
        <>
          <Choice legend="Status" value={form.status} onChange={(status) => change({ status })} options={[{ value: "live", label: "Live" }, { value: "hidden", label: "Hidden" }]} />
          <fieldset>
            <legend className={adminLabelClass}>Illustration</legend>
            <div className="grid grid-cols-5 gap-2">
              {Object.entries(ART).map(([art, { name }]) => (
                <label
                  key={art}
                  title={name}
                  className="relative cursor-pointer border-2 border-transparent bg-panel p-1.5 has-checked:border-brand has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--focus)"
                >
                  <input type="radio" name="art" value={art} aria-label={name} checked={form.art === art} onChange={() => change({ art })} className="absolute inset-0 cursor-pointer opacity-0" />
                  <ServiceArt art={art} />
                </label>
              ))}
            </div>
            <FieldNote>{(ART[form.art] ?? ART.custom).name}</FieldNote>
          </fieldset>
          <Field label="Example of our own work" value={form.proof} onChange={(proof) => change({ proof })} note="Something real that you made, such as: SlimShot, on Google Play. Leave it empty if there is none." />
        </>
      }
    >
      <Field label="Name" value={form.name} onChange={(name) => change({ name })} note={slug ? `The address stays www.techfamz.com/services/${slug}, so old links keep working.` : undefined} />
      <Field label="One line" value={form.line} onChange={(line) => change({ line })} rows={2} note="It stands under the name on the service's own page, and in Google." />
      <Field label="Who it is for" value={form.audience} onChange={(audience) => change({ audience })} rows={2} note="For example: When your customers expect you on their phones." />
      <Field
        label="Description"
        value={form.about}
        onChange={(about) => change({ about })}
        rows={5}
        note="Two or three sentences. Google reads this on the Services page and on the service's own page."
      />
      <Field
        label="What the client gets"
        value={form.delivers}
        onChange={(delivers) => change({ delivers })}
        rows={7}
        note="One on each line, like this: Live reports: See sales and stock as they happen."
      />
    </EntryFrame>
  );
}
