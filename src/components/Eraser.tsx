/** A felt board eraser, drawn in CSS. */
export function Eraser() {
  return (
    <div className="relative flex h-48 w-28 -rotate-6 flex-row overflow-hidden rounded-lg shadow-[0_20px_40px_rgb(0_0_0/0.45)]">
      <div className="w-2/5 bg-gradient-to-b from-[#A06B40] to-[#7A4E2C]" />
      <div className="flex-1 bg-[repeating-linear-gradient(90deg,#4A4F56_0_2px,#3E4249_2px_5px)]" />
      <div className="w-1.5 bg-chalk/40" />
    </div>
  )
}
