interface Props {
  open: boolean;
  onOpen: () => void;
  name: string;
}

/** CSS envelope: flap rotates open, wax seal cracks, letter slides up. */
export function Envelope({ open, onOpen, name }: Props) {
  return (
    <button
      type="button"
      className={`env ${open ? 'is-open' : ''}`}
      onClick={onOpen}
      aria-expanded={open}
      aria-controls="secret-letter"
      aria-label={open ? 'Envelope opened' : 'Open the envelope'}
      disabled={open}
    >
      <span className="env__back" aria-hidden="true" />
      <span className="env__paper" aria-hidden="true">
        <span className="env__paper-lines" />
      </span>
      <span className="env__front" aria-hidden="true">
        <span className="env__to hand">for {name}</span>
        <span className="env__mark mono">par avion · 항공우편</span>
      </span>
      <span className="env__flap" aria-hidden="true" />
      <span className="env__seal" aria-hidden="true">
        <span className="env__seal-letter">{name.charAt(0)}</span>
      </span>
      {!open && <span className="env__hint mono">click to open</span>}
    </button>
  );
}
