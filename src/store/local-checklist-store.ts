
import { $, useStore, useOnWindow } from '@builder.io/qwik';
import jsyaml from 'js-yaml';
import type { Sections } from '~/types/PSC';
import yamlContent from "~/data/personal-security-checklist.yml?raw";

export const useChecklist = () => {
  const state = useStore<{ checklist: Sections | null }>({ checklist: null });

  const fetchChecklist = $(async () => {
        return jsyaml.load(yamlContent);
  });

  useOnWindow('load', $(() => {
    fetchChecklist().then((checklist) => {
      state.checklist = checklist as Sections;
    });
  }));

  const setChecklist = $((newChecklist: Sections) => {
    state.checklist = newChecklist;
  });

  return { checklist: state, setChecklist };
};
