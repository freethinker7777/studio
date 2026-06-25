
export interface MidiDevice {
  id: string;
  name: string;
  manufacturer: string;
  state: string;
  connected: boolean;
}

export interface PerformancePad {
  id: string;
  label: string;
  category: "drum" | "bass" | "synth" | "fx";
  isPlaying: boolean;
  triggerCount: number;
}

export interface SequencerRow {
  id: string;
  label: string;
  steps: boolean[];
}
