"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { CheckCircle2, Loader2, Plus, ShieldCheck, Sparkles, Trash2 } from "lucide-react";
import { publishProfileAction, type ProfileActionState } from "@/app/actions/profile";
import type { ProfileDraftData } from "@/lib/validators";
import type { ActivityItem, ProfileVisibility, ProjectItem, ResearchItem } from "@/lib/types";

function Submit({ published }: { published: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn-primary !px-6 disabled:cursor-wait disabled:opacity-70">
      {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
      {pending ? "Publishing…" : published ? "Save & republish" : "Publish my profile"}
    </button>
  );
}

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-black/[.06] bg-white p-5 shadow-[0_4px_20px_rgba(47,26,163,.03)] sm:p-6">
      <h2 className="text-base font-extrabold tracking-tight">{title}</h2>
      {description && <p className="mt-1 text-xs leading-5 text-[#7b8186]">{description}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

export function ProfileForm({
  initial,
  visibility,
  published,
  aiModel,
}: {
  initial: ProfileDraftData;
  visibility: ProfileVisibility;
  published: boolean;
  aiModel?: string | null;
}) {
  const [state, action] = useActionState(publishProfileAction, {} as ProfileActionState);
  const [projects, setProjects] = useState<ProjectItem[]>(initial.projects || []);
  const [research, setResearch] = useState<ResearchItem[]>(initial.research || []);
  const [activities, setActivities] = useState<ActivityItem[]>(initial.activities || []);

  function updateProject(index: number, patch: Partial<ProjectItem>) {
    setProjects((items) => items.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  }
  function updateResearch(index: number, patch: Partial<ResearchItem>) {
    setResearch((items) => items.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  }
  function updateActivity(index: number, patch: Partial<ActivityItem>) {
    setActivities((items) => items.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  }

  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="projectsJson" value={JSON.stringify(projects)} />
      <input type="hidden" name="researchJson" value={JSON.stringify(research)} />
      <input type="hidden" name="activitiesJson" value={JSON.stringify(activities)} />
      {state.error && <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{state.error}</p>}

      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#5C1FD0]/12 bg-[#F4F2FF] px-4 py-3 text-xs leading-5 text-[#4b3b72]">
        <Sparkles className="h-4 w-4 shrink-0" />
        <span><span className="font-bold">AI draft ready for review.</span> Nothing here is public until you check the consent boxes and press publish.</span>
        {aiModel && <span className="ml-auto rounded-full bg-white px-2 py-1 font-mono text-[10px] text-[#7b8186]">{aiModel}</span>}
      </div>

      <Section title="The basics" description="Write this the way you'd introduce yourself to a mentor or collaborator.">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="fullName">Full name</label>
            <input id="fullName" name="fullName" required minLength={2} maxLength={100} defaultValue={initial.fullName} className="input" />
          </div>
          <div>
            <label className="label" htmlFor="headline">Headline</label>
            <input id="headline" name="headline" required minLength={2} maxLength={140} defaultValue={initial.headline} className="input" placeholder="Student researcher exploring…" />
          </div>
          <div>
            <label className="label" htmlFor="location">Location</label>
            <input id="location" name="location" maxLength={120} defaultValue={initial.location} className="input" placeholder="City, Country" />
          </div>
          <div>
            <label className="label" htmlFor="school">School</label>
            <input id="school" name="school" maxLength={140} defaultValue={initial.school} className="input" placeholder="School name" />
          </div>
          <div>
            <label className="label" htmlFor="grade">Grade / year</label>
            <input id="grade" name="grade" maxLength={60} defaultValue={initial.grade} className="input" placeholder="Grade 11" />
          </div>
        </div>
        <div className="mt-4">
          <label className="label" htmlFor="bio">About you</label>
          <textarea id="bio" name="bio" required minLength={20} maxLength={1200} rows={6} defaultValue={initial.bio} className="input resize-y text-sm leading-6" />
          <p className="mt-1 text-[11px] text-[#7b8186]">Third person reads well in a directory. 60–220 words is the sweet spot.</p>
        </div>
      </Section>

      <Section title="Research" description="What questions are you exploring? Keep it specific and honest.">
        <label className="label" htmlFor="researchSummary">Research summary</label>
        <textarea id="researchSummary" name="researchSummary" maxLength={1200} rows={4} defaultValue={initial.researchSummary} className="input resize-y text-sm leading-6" placeholder="Topics, methods, questions, and what you've found so far." />
        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="text-xs font-bold text-[#5d6368]">Research items</p>
          <button type="button" onClick={() => setResearch((r) => [...r, { title: "", summary: "", year: "", link: "" }])} className="btn-secondary !py-1.5 !px-3 !text-xs">
            <Plus className="h-3.5 w-3.5" /> Add research
          </button>
        </div>
        <div className="mt-3 space-y-3">
          {research.length === 0 && <p className="rounded-xl bg-[#F7F8FB] px-3 py-4 text-xs text-[#7b8186]">No research items yet. That's okay — add one when you're ready.</p>}
          {research.map((item, i) => (
            <div key={i} className="rounded-xl border border-black/[.07] bg-[#fcfcfd] p-3.5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-bold text-[#5d6368]">Research {i + 1}</p>
                <button type="button" onClick={() => setResearch((r) => r.filter((_, idx) => idx !== i))} className="text-[#9aa0a4] hover:text-red-600" aria-label="Remove research item"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
              <div className="mt-2 grid gap-2 sm:grid-cols-[1fr_100px]">
                <input value={item.title} onChange={(e) => updateResearch(i, { title: e.target.value })} className="input !py-2 text-sm" placeholder="Title" />
                <input value={item.year || ""} onChange={(e) => updateResearch(i, { year: e.target.value })} className="input !py-2 text-sm" placeholder="Year" />
              </div>
              <textarea value={item.summary} onChange={(e) => updateResearch(i, { summary: e.target.value })} className="input mt-2 resize-y !py-2 text-sm" rows={2} placeholder="One or two sentences about the work." />
              <input value={item.link || ""} onChange={(e) => updateResearch(i, { link: e.target.value })} className="input mt-2 !py-2 text-sm" placeholder="Optional link (https://…)" />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Projects" description="The things you've built, tested, written, or shipped.">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-bold text-[#5d6368]">Project list</p>
          <button type="button" onClick={() => setProjects((p) => [...p, { title: "", description: "", link: "", tags: [] }])} className="btn-secondary !py-1.5 !px-3 !text-xs">
            <Plus className="h-3.5 w-3.5" /> Add project
          </button>
        </div>
        <div className="mt-3 space-y-3">
          {projects.length === 0 && <p className="rounded-xl bg-[#F7F8FB] px-3 py-4 text-xs text-[#7b8186]">No projects yet. Add your first build above.</p>}
          {projects.map((item, i) => (
            <div key={i} className="rounded-xl border border-black/[.07] bg-[#fcfcfd] p-3.5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-bold text-[#5d6368]">Project {i + 1}</p>
                <button type="button" onClick={() => setProjects((p) => p.filter((_, idx) => idx !== i))} className="text-[#9aa0a4] hover:text-red-600" aria-label="Remove project"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
              <input value={item.title} onChange={(e) => updateProject(i, { title: e.target.value })} className="input mt-2 !py-2 text-sm" placeholder="Project title" />
              <textarea value={item.description} onChange={(e) => updateProject(i, { description: e.target.value })} className="input mt-2 resize-y !py-2 text-sm" rows={2} placeholder="What did you build and what did you learn?" />
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                <input value={item.link || ""} onChange={(e) => updateProject(i, { link: e.target.value })} className="input !py-2 text-sm" placeholder="Link (https://…)" />
                <input value={(item.tags || []).join(", ")} onChange={(e) => updateProject(i, { tags: e.target.value.split(",").map((t) => t.trim()).filter(Boolean) })} className="input !py-2 text-sm" placeholder="Tags: Climate, React" />
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Skills, links & activities" description="Be specific. 'Python' is more useful to a reader than 'coding'.">
        <div>
          <label className="label" htmlFor="skills">Skills (comma separated)</label>
          <input id="skills" name="skills" defaultValue={initial.skills.join(", ")} className="input" placeholder="Python, Data Analysis, Public Speaking" />
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div><label className="label" htmlFor="website">Website / portfolio</label><input id="website" name="website" defaultValue={initial.links.website || ""} className="input" placeholder="https://…" /></div>
          <div><label className="label" htmlFor="linkedin">LinkedIn</label><input id="linkedin" name="linkedin" defaultValue={initial.links.linkedin || ""} className="input" placeholder="https://linkedin.com/in/…" /></div>
          <div><label className="label" htmlFor="github">GitHub</label><input id="github" name="github" defaultValue={initial.links.github || ""} className="input" placeholder="https://github.com/…" /></div>
          <div><label className="label" htmlFor="scholar">Scholar / publication</label><input id="scholar" name="scholar" defaultValue={initial.links.scholar || ""} className="input" placeholder="https://…" /></div>
        </div>
        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="text-xs font-bold text-[#5d6368]">Activities</p>
          <button type="button" onClick={() => setActivities((a) => [...a, { title: "", description: "" }])} className="btn-secondary !py-1.5 !px-3 !text-xs">
            <Plus className="h-3.5 w-3.5" /> Add activity
          </button>
        </div>
        <div className="mt-3 space-y-3">
          {activities.map((item, i) => (
            <div key={i} className="rounded-xl border border-black/[.07] bg-[#fcfcfd] p-3.5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-bold text-[#5d6368]">Activity {i + 1}</p>
                <button type="button" onClick={() => setActivities((a) => a.filter((_, idx) => idx !== i))} className="text-[#9aa0a4] hover:text-red-600" aria-label="Remove activity"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
              <input value={item.title} onChange={(e) => updateActivity(i, { title: e.target.value })} className="input mt-2 !py-2 text-sm" placeholder="Activity or role" />
              <input value={item.description || ""} onChange={(e) => updateActivity(i, { description: e.target.value })} className="input mt-2 !py-2 text-sm" placeholder="Short description (optional)" />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Privacy & consent" description="This is the important part. You control what becomes public.">
        <div className="space-y-3">
          {[
            { name: "showLocation", label: "Show my location", defaultChecked: visibility.location },
            { name: "showSchool", label: "Show my school and grade", defaultChecked: visibility.school },
            { name: "showLinks", label: "Show my links", defaultChecked: visibility.links },
          ].map((item) => (
            <label key={item.name} className="flex items-center justify-between gap-4 rounded-xl border border-black/[.06] px-4 py-3 text-sm">
              <span>{item.label}</span>
              <input type="checkbox" name={item.name} defaultChecked={item.defaultChecked} className="h-4 w-4 accent-[#5C1FD0]" />
            </label>
          ))}
        </div>
        <div className="mt-5 space-y-3 rounded-xl border border-[#5C1FD0]/15 bg-[#F4F2FF] p-4">
          <label className="flex items-start gap-3 text-sm leading-6">
            <input type="checkbox" name="consentGiven" required defaultChecked={published} className="mt-1 h-4 w-4 shrink-0 accent-[#5C1FD0]" />
            <span><span className="font-bold">I consent to publish this profile.</span> I understand it will be visible on the public Buildemics directory and may be indexed by search engines and AI crawlers.</span>
          </label>
          <label className="flex items-start gap-3 text-sm leading-6">
            <input type="checkbox" name="guardianAttested" required defaultChecked={published} className="mt-1 h-4 w-4 shrink-0 accent-[#5C1FD0]" />
            <span><span className="font-bold">Guardian attestation.</span> If I am under 18, a parent or guardian has reviewed this public profile and agrees to its publication.</span>
          </label>
        </div>
        <p className="mt-3 flex items-center gap-1.5 text-[11px] text-[#7b8186]"><ShieldCheck className="h-3.5 w-3.5" /> You can unpublish or change visibility any time in Settings.</p>
      </Section>

      <div className="sticky bottom-4 z-20 flex items-center justify-between gap-3 rounded-2xl border border-black/[.08] bg-white/95 p-3 shadow-[0_12px_40px_rgba(47,26,163,.14)] backdrop-blur">
        <p className="hidden text-xs text-[#7b8186] sm:block">Review once more. Your name will be public.</p>
        <Submit published={published} />
      </div>
    </form>
  );
}
