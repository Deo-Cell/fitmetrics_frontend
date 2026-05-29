interface TooltipProps {
  tip: string;
}

export default function Tooltip({ tip }: TooltipProps) {
  return <span className="info-tip" data-tip={tip}>i</span>;
}
