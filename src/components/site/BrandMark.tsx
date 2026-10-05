export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="brandmark" aria-label="North19">
      <span className="brandmark-symbol" aria-hidden="true"><span /><span /><span /></span>
      {!compact && <span>North<span className="brandmark-number">19</span></span>}
    </span>
  );
}
