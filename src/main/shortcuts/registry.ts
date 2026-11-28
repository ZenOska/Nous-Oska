export interface ShortcutBinding {
  id: string;
  accelerator: string;
  description: string;
  handler: () => void;
}

/**
 * Normalizes keyboard shortcut strings (e.g. "Ctrl + Shift + t" -> "CommandOrControl+Shift+T")
 * and manages conflict-free registration and dispatch.
 */
export class KeyboardShortcutRegistry {
  private readonly byAccelerator: Map<string, ShortcutBinding> = new Map();
  private readonly byId: Map<string, ShortcutBinding> = new Map();

  public normalizeAccelerator(raw: string): string {
    const parts = raw
      .split('+')
      .map((p) => p.trim())
      .filter(Boolean);

    const modifiers = new Set<string>();
    let key = '';

    for (const part of parts) {
      const lower = part.toLowerCase();
      if (lower === 'ctrl' || lower === 'control' || lower === 'cmd' || lower === 'command' || lower === 'commandorcontrol' || lower === 'mod') {
        modifiers.add('CommandOrControl');
      } else if (lower === 'shift') {
        modifiers.add('Shift');
      } else if (lower === 'alt' || lower === 'option') {
        modifiers.add('Alt');
      } else {
        key = part.length === 1 ? part.toUpperCase() : part[0].toUpperCase() + part.slice(1);
      }
    }

    const orderedMods = ['CommandOrControl', 'Alt', 'Shift'].filter((m) => modifiers.has(m));
    return key ? [...orderedMods, key].join('+') : orderedMods.join('+');
  }

  public register(binding: ShortcutBinding, overwrite = false): ShortcutBinding {
    const normalized = this.normalizeAccelerator(binding.accelerator);
    const existing = this.byAccelerator.get(normalized);
    if (existing && existing.id !== binding.id && !overwrite) {
      throw new Error(`Shortcut conflict on "${normalized}" (already bound to "${existing.id}")`);
    }

    const prevForId = this.byId.get(binding.id);
    if (prevForId) {
      this.byAccelerator.delete(prevForId.accelerator);
    }

    const stored: ShortcutBinding = { ...binding, accelerator: normalized };
    this.byAccelerator.set(normalized, stored);
    this.byId.set(binding.id, stored);
    return stored;
  }

  public unregister(id: string): boolean {
    const existing = this.byId.get(id);
    if (!existing) {
      return false;
    }
    this.byId.delete(id);
    this.byAccelerator.delete(existing.accelerator);
    return true;
  }

  public dispatch(accelerator: string): boolean {
    const normalized = this.normalizeAccelerator(accelerator);
    const binding = this.byAccelerator.get(normalized);
    if (!binding) {
      return false;
    }
    binding.handler();
    return true;
  }

  public list(): ShortcutBinding[] {
    return Array.from(this.byId.values());
  }
}
